"use client";

import { useActionState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserIcon, Store01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormFieldError, fieldError } from "@/components/shared/form-field-error";
import { useActionToast } from "@/lib/hooks/use-action-toast";
import { registerAction } from "../_actions/auth-actions";
import type { ActionState } from "@/lib/types";

const ROLE_OPTIONS = [
  {
    value: "CUSTOMER",
    label: "Customer",
    description: "Rent gear for trips",
    icon: UserIcon,
  },
  {
    value: "PROVIDER",
    label: "Provider",
    description: "List gear & earn",
    icon: Store01Icon,
  },
] as const;

export const RegisterForm = () => {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    registerAction,
    null,
  );
  useActionToast(state);
  const issues = state && !state.success ? state.errorDetails?.issues : undefined;

  return (
    <form action={formAction} className="w-full max-w-md space-y-4">
      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-medium">I want to...</legend>
        <div role="radiogroup" aria-label="Account type" className="grid grid-cols-2 gap-2">
          {ROLE_OPTIONS.map((option) => (
            <label key={option.value} className="block cursor-pointer">
              <input
                type="radio"
                name="role"
                value={option.value}
                defaultChecked={option.value === "CUSTOMER"}
                className="peer sr-only"
              />
              <div className="flex flex-col items-center gap-1 rounded-xl border border-input px-3 py-3 text-center text-muted-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring/50">
                <HugeiconsIcon icon={option.icon} size={20} />
                <span className="text-sm font-medium">{option.label}</span>
                <span className="text-xs">{option.description}</span>
              </div>
            </label>
          ))}
        </div>
        <FormFieldError message={fieldError(issues, "role")} />
      </fieldset>

      <div className="space-y-1">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" type="text" required minLength={2} maxLength={255} />
        <FormFieldError message={fieldError(issues, "name")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
        <FormFieldError message={fieldError(issues, "email")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          maxLength={128}
        />
        <FormFieldError message={fieldError(issues, "password")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="phone">
          Phone <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input id="phone" name="phone" type="tel" maxLength={30} />
        <FormFieldError message={fieldError(issues, "phone")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="address">
          Address <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Textarea id="address" name="address" maxLength={500} rows={2} />
        <FormFieldError message={fieldError(issues, "address")} />
      </div>

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-primary underline">
          Login
        </Link>
      </p>
    </form>
  );
};
