import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const createSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  date_of_birth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  phone: z.string().trim().max(40).optional().nullable(),
  gender: z.string().trim().max(20).optional().nullable(),
  address: z.string().trim().max(500).optional().nullable(),
  vehicle_type: z.string().trim().max(40).optional().nullable(),
  license_type: z.string().trim().max(40).optional().nullable(),
  batch_timing: z.string().trim().max(40).optional().nullable(),
  joining_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().nullable(),
  payment_amount: z.number().min(0).max(1000000).optional(),
  instructor_name: z.string().trim().max(100).optional().nullable(),
  notes: z.string().trim().max(1000).optional().nullable(),
});

async function assertAdmin(userId: string) {
  const { data: roles } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", userId);
  if (!roles?.some((r) => r.role === "admin")) {
    throw new Error("Forbidden: admin only");
  }
}

export const listCandidates = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.userId);
    const { data, error } = await supabaseAdmin
      .from("candidates")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const createCandidate = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => createSchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.userId);

    const firstName = data.full_name
      .trim()
      .split(/\s+/)[0]
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    const birthYear = new Date(data.date_of_birth).getFullYear();
    if (!firstName || !birthYear || Number.isNaN(birthYear)) {
      throw new Error("Could not derive credentials from name/birth year");
    }
    const password = `${firstName}@${birthYear}`;

    const { data: created, error: authErr } =
      await supabaseAdmin.auth.admin.createUser({
        email: data.email,
        password,
        email_confirm: true,
        user_metadata: { full_name: data.full_name },
      });
    if (authErr || !created.user) {
      throw new Error(authErr?.message ?? "Failed to create auth user");
    }

    const userId = created.user.id;

    const { error: roleErr } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: userId, role: "candidate" });
    if (roleErr) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      throw new Error(roleErr.message);
    }

    const { error: insErr } = await supabaseAdmin.from("candidates").insert({
      user_id: userId,
      full_name: data.full_name,
      email: data.email,
      date_of_birth: data.date_of_birth,
      phone: data.phone ?? null,
      gender: data.gender ?? null,
      address: data.address ?? null,
      vehicle_type: data.vehicle_type ?? null,
      license_type: data.license_type ?? null,
      batch_timing: data.batch_timing ?? null,
      joining_date: data.joining_date ?? null,
      payment_amount: data.payment_amount ?? 0,
      instructor_name: data.instructor_name ?? null,
      notes: data.notes ?? null,
    });
    if (insErr) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      throw new Error(insErr.message);
    }

    return { ok: true as const, email: data.email, password };
  });

export const deleteCandidate = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ id: z.string().uuid() }).parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context.userId);
    const { data: row, error: fetchErr } = await supabaseAdmin
      .from("candidates")
      .select("user_id")
      .eq("id", data.id)
      .maybeSingle();
    if (fetchErr) throw new Error(fetchErr.message);

    const { error: delErr } = await supabaseAdmin
      .from("candidates")
      .delete()
      .eq("id", data.id);
    if (delErr) throw new Error(delErr.message);

    if (row?.user_id) {
      await supabaseAdmin.auth.admin.deleteUser(row.user_id);
    }
    return { ok: true as const };
  });
