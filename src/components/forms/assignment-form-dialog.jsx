import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/forms/form-field";
import { formatMoneyPair } from "@/lib/utils";

const schema = z.object({
  developer_id: z.string().min(1, "Choose a developer."),
  requirement_id: z.string().min(1, "Choose a requirement."),
  start_date: z.string().min(1, "Start date is required."),
  end_date: z.string().optional(),
  client_billing_amount: z.coerce.number().min(0),
  developer_cost: z.coerce.number().min(0),
  currency_code: z.string().min(1),
});

export function AssignmentFormDialog({ open, onOpenChange, onSubmit, currentItem, saving, developers, requirements }) {
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { developer_id: "", requirement_id: "", start_date: "", end_date: "", client_billing_amount: 0, developer_cost: 0, currency_code: "INR" }
  });

  useEffect(() => {
    reset({
      developer_id: currentItem?.developer_id ?? "",
      requirement_id: currentItem?.requirement_id ?? "",
      start_date: currentItem?.start_date ?? "",
      end_date: currentItem?.end_date ?? "",
      client_billing_amount: currentItem?.client_billing_amount ?? 0,
      developer_cost: currentItem?.developer_cost ?? 0,
      currency_code: currentItem?.currency_code ?? "INR",
    });
  }, [currentItem, reset]);

  const billing = watch("client_billing_amount");
  const cost = watch("developer_cost");
  const currencyCode = watch("currency_code");
  const profit = useMemo(() => Number(billing || 0) - Number(cost || 0), [billing, cost]);
  const margin = billing && Number(billing) > 0 ? Math.round((profit / Number(billing)) * 100) : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{currentItem?.id ? "Edit Assignment" : "Assign Developer"}</DialogTitle>
          <DialogDescription>Link a developer to a requirement and capture revenue, cost, and project timing.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(async (values) => {
          const success = await onSubmit(values, currentItem);
          if (success) onOpenChange(false);
        })}>
          <FormField id="assign-developer" label="Developer" error={errors.developer_id?.message}>
            <Select id="assign-developer" {...register("developer_id")}>
              <option value="">Select developer</option>
              {developers.map((d) => (
                <option key={d.id} value={d.id}>{d.name} ({d.availability})</option>
              ))}
            </Select>
          </FormField>
          <FormField id="assign-req" label="Requirement" error={errors.requirement_id?.message}>
            <Select id="assign-req" {...register("requirement_id")}>
              <option value="">Select requirement</option>
              {requirements.map((r) => (
                <option key={r.id} value={r.id}>{r.role} — {r.client?.name ?? "Unknown"}</option>
              ))}
            </Select>
          </FormField>
          <FormField id="assign-start" label="Start Date" error={errors.start_date?.message}>
            <Input id="assign-start" type="date" {...register("start_date")} />
          </FormField>
          <FormField id="assign-end" label="End Date (optional)" error={errors.end_date?.message}>
            <Input id="assign-end" type="date" {...register("end_date")} />
          </FormField>
          <FormField id="assign-billing" label="Client Billing Amount" error={errors.client_billing_amount?.message}>
            <Input id="assign-billing" type="number" placeholder="0" {...register("client_billing_amount")} />
          </FormField>
          <FormField id="assign-cost" label="Developer Cost" error={errors.developer_cost?.message}>
            <Input id="assign-cost" type="number" placeholder="0" {...register("developer_cost")} />
          </FormField>
          <FormField id="assign-currency" label="Currency" error={errors.currency_code?.message} className="md:col-span-2">
            <Select id="assign-currency" {...register("currency_code")}>
              <option value="INR">₹ INR — Indian Rupee</option>
              <option value="USD">$ USD — US Dollar</option>
            </Select>
          </FormField>

          {/* Live profit preview */}
          <div className={`md:col-span-2 rounded-xl p-4 border ${profit >= 0 ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Auto-calculated Profit</p>
                <p className={`mt-1 text-xl font-bold ${profit >= 0 ? "text-green-700" : "text-red-700"}`}>
                  {formatMoneyPair(profit, currencyCode)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Margin</p>
                <p className={`text-lg font-bold ${margin >= 20 ? "text-green-600" : margin >= 0 ? "text-amber-600" : "text-red-600"}`}>
                  {margin}%
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Assignment"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
