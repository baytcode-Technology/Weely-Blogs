import { cookies } from "next/headers";
import { ADMIN_LANG_COOKIE, parseAdminLang, type AdminLang } from "@/lib/admin-copy";

export async function getAdminLang(): Promise<AdminLang> {
  const store = await cookies();
  return parseAdminLang(store.get(ADMIN_LANG_COOKIE)?.value);
}
