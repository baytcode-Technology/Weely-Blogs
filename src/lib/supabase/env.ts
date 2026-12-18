export function publicKey() {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  );
}

export function hasPublicSupabase() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && publicKey());
}

export function hasServiceRole() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function readAdminRole(claims: unknown) {
  if (!claims || typeof claims !== "object") return null;
  const metadata = (claims as { app_metadata?: { role?: unknown } }).app_metadata;
  return typeof metadata?.role === "string" ? metadata.role : null;
}
