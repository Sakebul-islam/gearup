import type { ApiIssue } from "@/lib/types";

export const fieldError = (issues: ApiIssue[] | undefined, path: string): string | undefined => {
  return issues?.find((issue) => issue.path === path)?.message;
};

export const FormFieldError = ({ message }: { message?: string }) => {
  if (!message) return null;
  return <p className="text-xs text-destructive">{message}</p>;
};
