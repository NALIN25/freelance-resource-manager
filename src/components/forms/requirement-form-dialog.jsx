import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CURRENCY_OPTIONS, REQUIREMENT_STATUSES, TECHNOLOGY_SUGGESTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/forms/form-field";

const schema = z.object({
  client_id: z.string().min(1, "Choose a client."),
  role: z.string().min(2, "Role is required."),
  cloud: z.string().min(1, "Technology is required."),
  experience_required: z.coerce.number().min(0),
  budget: z.coerce.number().min(0),
  currency_code: z.string().min(1),
  status: z.string().min(1),
});

export function RequirementFormDialog({ open, onOpenChange, onSubmit, currentItem, saving, clients }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { client_id: "", role: "", cloud: "", experience_required: 0, budget: 0, currency_code: "INR", status: "Open" }
  });

  useEffect(() => {
    reset({
      client_id: currentItem?.client_id ?? "",
      role: currentItem?.role ?? "",
      cloud: currentItem?.cloud ?? "",
      experience_required: currentItem?.experience_required ?? 0,
      budget: currentItem?.budget ?? 0,
      currency_code: currentItem?.currency_code ?? "INR",
      status: currentItem?.status ?? "Open",
    });
  }, [currentItem, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{currentItem?.id ? "Edit Requirement" : "Add Requirement"}</DialogTitle>
          <DialogDescription>Capture the role, client, budget, and delivery status for each job.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(async (values) => {
          const success = await onSubmit(values, currentItem);
          if (success) onOpenChange(false);
        })}>
          <FormField id="req-client" label="Client" error={errors.client_id?.message}>
            <Select id="req-client" {...register("client_id")}>
              <option value="">Select client</option>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </FormField>
          <FormField id="req-role" label="Role" error={errors.role?.message}>
            <Input id="req-role" placeholder="e.g. Salesforce Developer" {...register("role")} />
          </FormField>
          <FormField id="req-cloud" label="Technology / Domain" error={errors.cloud?.message}>
            <Input id="req-cloud" list="tech-suggestions" placeholder="Salesforce, React, AWS..." {...register("cloud")} />
          </FormField>
          <FormField id="req-exp" label="Experience Required (yrs)" error={errors.experience_required?.message}>
            <Input id="req-exp" type="number" step="0.5" {...register("experience_required")} />
          </FormField>
          <FormField id="req-budget" label="Budget" error={errors.budget?.message}>
            <Input id="req-budget" type="number" placeholder="0" {...register("budget")} />
          </FormField>
          <FormField id="req-currency" label="Currency" error={errors.currency_code?.message}>
            <Select id="req-currency" {...register("currency_code")}>
              <option value="INR">₹ INR — Indian Rupee</option>
              <option value="USD">$ USD — US Dollar</option>
            </Select>
          </FormField>
          <FormField id="req-status" label="Status" error={errors.status?.message} className="md:col-span-2">
            <Select id="req-status" {...register("status")}>
              {REQUIREMENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
          </FormField>
          <datalist id="tech-suggestions">
            {TECHNOLOGY_SUGGESTIONS.map((o) => <option key={o} value={o} />)}
          </datalist>
          <div className="md:col-span-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Requirement"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
