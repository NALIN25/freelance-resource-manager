import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { signInWithPassword, signUpWithPassword } from "@/lib/api";
import { getErrorMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/forms/form-field";

const loginSchema = z.object({
  fullName: z.string().optional(),
  email: z.string().email("Enter a valid email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export function AuthForm() {
  const [mode, setMode] = useState("login");
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { fullName: "", email: "", password: "" }
  });

  const onSubmit = async (values) => {
    setSubmitting(true);
    const action = mode === "login"
      ? signInWithPassword(values.email, values.password)
      : signUpWithPassword(values.email, values.password, values.fullName);
    const { error } = await action;
    if (error) toast.error(getErrorMessage(error, `Unable to ${mode}.`));
    else if (mode === "signup") toast.success("Account created. Check your inbox to confirm your email.");
    else toast.success("Welcome back!");
    setSubmitting(false);
  };

  return (
    <div className="w-full max-w-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm">
          <span className="text-white font-bold text-sm">RM</span>
        </div>
        <div>
          <h1 className="font-bold text-slate-900 text-base">Resource Manager</h1>
          <p className="text-xs text-slate-400">Operations Dashboard</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
        <h2 className="text-lg font-bold text-slate-800 mb-1">
          {mode === "login" ? "Sign in to your account" : "Create your account"}
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          {mode === "login"
            ? "Manage clients, developers, and margins from one dashboard."
            : "Start managing resources, requirements, and revenue."}
        </p>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {mode === "signup" && (
            <FormField id="fullName" label="Full Name" error={errors.fullName?.message}>
              <Input id="fullName" placeholder="Aman Patel" {...register("fullName")} />
            </FormField>
          )}
          <FormField id="email" label="Email" error={errors.email?.message}>
            <Input id="email" placeholder="you@company.com" {...register("email")} />
          </FormField>
          <FormField id="password" label="Password" error={errors.password?.message}>
            <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
          </FormField>
          <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-2" type="submit" disabled={submitting}>
            {submitting ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-400">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button type="button" className="text-indigo-600 font-semibold hover:underline" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
