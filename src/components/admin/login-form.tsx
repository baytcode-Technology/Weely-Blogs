"use client";

import { useActionState } from "react";
import { signInAction } from "@/app/admin/actions";
import { useAdminLang } from "@/components/admin/lang";
import { FormMessage, SaveButton, Sheen, TextField } from "@/components/admin/ui";
import { initialActionState } from "@/lib/types";

export function LoginForm() {
  const { copy } = useAdminLang();
  const [state, action, pending] = useActionState(signInAction, initialActionState);
  return (
    <form action={action} className="relative mt-8 w-full max-w-md space-y-4 rounded-2xl border border-line bg-card p-8">
      <Sheen pending={pending} />
      <TextField label={copy.email} name="email" type="email" required />
      <TextField label={copy.password} name="password" type="password" required />
      <SaveButton pending={pending} label={copy.signIn} />
      <FormMessage state={state} />
    </form>
  );
}
