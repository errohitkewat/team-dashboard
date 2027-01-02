import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import FormField from "../components/FormField";
import { signupSchema, type SignupValues } from "../schemas";
import { useAuth } from "../useAuth";
import { useState } from "react";

export default function Signup() {
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });

  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");


  async function onSubmit(values: SignupValues) {
    setMessage("");

    try {
      const { needsConfirmation } = await signUp(values.fullName, values.email, values.password);
      if (needsConfirmation) { 
        setMessage("Check your email to confirm your account.");
        return;
      }
      navigate("/", { replace: true });
    }
    catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }


  return (
    <div className="w-full max-w-sm sm:max-w-md ">
      <h1 className="text-2xl font-semibold sm:text-3xl">Create your account</h1>
      <p className="mt-1 text-sm text-slate-500">Start managing your team’s tasks</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <FormField
          label="Full name"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register("fullName")}
        />
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <FormField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        {errors.root && (
          <p role="alert" className="text-sm text-red-600">{errors.root.message}</p>
        )}
        {message && (
          <p role="status" className="text-sm text-green-700">{message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-3 text-base font-medium text-white hover:bg-indigo-500 disabled:opacity-60 sm:py-2.5 sm:text-sm"
        >
          {isSubmitting ? "Creating account…" : "Sign up"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-indigo-600">
          Log in
        </Link>
      </p>
    </div>
  );
}