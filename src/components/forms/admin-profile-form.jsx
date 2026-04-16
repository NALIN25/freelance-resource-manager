import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/forms/form-field";

const schema = z.object({
  full_name: z.string().min(2, "Name is required."),
  title: z.string().optional(),
  company_name: z.string().optional(),
  phone: z.string().optional(),
});

export function AdminProfileForm({ profile, email, saving, onSubmit }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { full_name: "", title: "", company_name: "", phone: "" }
  });

  useEffect(() => {
    reset({
      full_name: profile?.full_name ?? "",
      title: profile?.title ?? "",
      company_name: profile?.company_name ?? "",
      phone: profile?.phone ?? "",
    });
  }, [profile, reset]);

  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-slate-800">Admin Profile</CardTitle>
        <CardDescription>Update your name and business details shown across the workspace.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
          <FormField id="admin-name" label="Full Name" error={errors.full_name?.message}>
            <Input id="admin-name" placeholder="Your name" {...register("full_name")} />
          </FormField>
          <div className="grid gap-1.5">
            <span className="text-sm font-medium text-slate-700">Login Email</span>
            <Input value={email ?? ""} disabled className="bg-slate-50 text-slate-400" />
          </div>
          <FormField id="admin-title" label="Title / Role" error={errors.title?.message}>
            <Input id="admin-title" placeholder="Founder, HR Manager..." {...register("title")} />
          </FormField>
          <FormField id="admin-company" label="Company Name" error={errors.company_name?.message}>
            <Input id="admin-company" placeholder="BluePeak Talent" {...register("company_name")} />
          </FormField>
          <FormField id="admin-phone" label="Phone" error={errors.phone?.message} className="md:col-span-2">
            <Input id="admin-phone" placeholder="+91 98765 43210" {...register("phone")} />
          </FormField>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" disabled={saving} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              {saving ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
