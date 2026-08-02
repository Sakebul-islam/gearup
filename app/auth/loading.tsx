import { Skeleton } from "@/components/ui/skeleton";

const AuthLoading = () => {
  return (
    <div className="w-full max-w-sm space-y-4">
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  );
};

export default AuthLoading;
