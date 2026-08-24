import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { ArrowRight, Loader2, LockKeyhole, User } from "lucide-react";
import { useAuth } from "../../lib/hook/useAuth";
import { toast } from "sonner";
import { LoginDTO, type CredentialType } from "../../lib/types/AuthType";

const inputClass =
  "w-full rounded-xl border border-[#dfe6ee] bg-white px-4 py-3 pl-11 text-sm text-[#1d2433] placeholder:text-[#9aa7b8] transition-colors focus:border-[#1f6feb] focus:outline-none focus:ring-2 focus:ring-[#1f6feb]/20";

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CredentialType>({
    resolver: zodResolver(LoginDTO),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = async (data: CredentialType) => {
    try {
      await login(data);
      toast.success("Welcome back!");
      navigate("/admin");
    } catch (error) {
      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message ?? "Invalid username or password";
      toast.error("Error logging in", {
        description: message,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="username" className="text-sm font-semibold text-[#1d2433]">
          Username
        </label>
        <Controller
          name="username"
          control={control}
          render={({ field }) => (
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa7b8]" />
              <input
                {...field}
                id="username"
                type="text"
                placeholder="your_username"
                autoComplete="username"
                className={inputClass}
              />
            </div>
          )}
        />
        {errors.username && (
          <p className="text-xs font-medium text-red-500">{errors.username.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-semibold text-[#1d2433]">
          Password
        </label>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa7b8]" />
              <input
                {...field}
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                className={inputClass}
              />
            </div>
          )}
        />
        {errors.password && (
          <p className="text-xs font-medium text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="flex items-center justify-end">
        <button
          type="button"
          className="text-xs font-semibold text-[#1f6feb] transition-colors hover:text-[#175fd2]"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1f6feb] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(31,111,235,0.25)] transition-all hover:bg-[#175fd2] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign In
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
