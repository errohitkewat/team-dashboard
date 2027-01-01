import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { loginSchema, type LoginValues } from "../schemas";
import FormField from "../components/FormField";


export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginValues) {
    console.log(values.email); // TODO: replace with Supabase sign-in
  }

  return (
    // Plain on mobile, card from tablet up
    <div className="w-full max-w-sm sm:max-w-md">
      <h1 className="text-2xl font-semibold sm:text-3xl">Welcome back</h1>
      <p className="mt-1 text-sm text-slate-500">Log in to your account</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-4"
      >
        {/* Email */}
        <FormField
          label="email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          { ...register("email") }
        />

        {/* Password */}
        <FormField
          label="password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          { ...register("password") }
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-3 text-base font-medium text-white hover:bg-indigo-500 disabled:opacity-60 sm:py-2.5 sm:text-sm"
        >
          {isSubmitting ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500">
        Don’t have an account?{" "}
        <Link to="/signup" className="font-medium text-indigo-600">
          Sign up
        </Link>
      </p>
    </div>
  );
}