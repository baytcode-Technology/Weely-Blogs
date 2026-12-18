"use client";

import { useActionState } from "react";
import { signInAction } from "@/app/admin/actions";
import { FormMessage, SaveButton, Sheen, TextField } from "@/components/admin/ui";
import { initialActionState } from "@/lib/types";

export function LoginForm() {
  const [state, action, pending] = useActionState(signInAction, initialActionState);
  return (
    <form action={action} className="relative mt-8 w-full max-w-md space-y-4 rounded-2xl border border-line bg-card p-8">
      <Sheen pending={pending} />
      <TextField label="Email" name="email" type="email" required />
      <TextField label="Password" name="password" type="password" required />
      <SaveButton pending={pending} label="Sign in" />
      <FormMessage state={state} />
    </form>
  );
}
