"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormFieldError, fieldError } from "@/components/shared/form-field-error";
import { useActionToast } from "@/lib/hooks/use-action-toast";
import { loginAction } from "../_actions/auth-actions";
import type { ActionState } from "@/lib/types";

export const LoginForm = () => {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "";
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    loginAction.bind(null, redirectTo),
    null,
  );
  useActionToast(state);
  const issues = state && !state.success ? state.errorDetails?.issues : undefined;

  return (
    <form action={formAction} className="w-full max-w-sm space-y-4">
      <div className="space-y-1">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
        <FormFieldError message={fieldError(issues, "email")} />
      </div>
      <div className="space-y-1">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" required />
        <FormFieldError message={fieldError(issues, "password")} />
      </div>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Logging in..." : "Login"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        No account?{" "}
        <Link href="/auth/register" className="text-primary underline">
          Register
        </Link>
      </p>
    </form>
  );
};
