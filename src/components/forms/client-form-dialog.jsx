import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CLIENT_TYPE_SUGGESTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/forms/form-field";

const schema = z.object({
  name: z.string().min(2, "Client name is required."),
  client_type: z.string().min(2, "Client type is required."),
  contact_person: z.string().min(2, "Contact person is required."),
  email: z.string().email("Enter a valid email.")
});

export function ClientFormDialog({ open, onOpenChange, onSubmit, currentItem, saving }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      client_type: CLIENT_TYPE_SUGGESTIONS[0],
      contact_person: "",
      email: ""
    }
  });

  useEffect(() => {
    reset(currentItem ?? { name: "", client_type: CLIENT_TYPE_SUGGESTIONS[0], contact_person: "", email: "" });
  }, [currentItem, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{currentItem?.id ? "Edit client" : "Add client"}</DialogTitle>
          <DialogDescription>Keep your client directory current so requirements and billing stay accurate.</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={handleSubmit(async (values) => {
            const success = await onSubmit(values, currentItem);
            if (success) {
              onOpenChange(false);
            }
          })}
        >
          <FormField id="client-name" label="Name" error={errors.name?.message}>
            <Input id="client-name" {...register("name")} />
          </FormField>
          <FormField id="client-type" label="Client type" error={errors.client_type?.message}>
            <Input id="client-type" list="client-type-options" {...register("client_type")} />
          </FormField>
          <FormField id="client-contact" label="Contact person" error={errors.contact_person?.message}>
            <Input id="client-contact" {...register("contact_person")} />
          </FormField>
          <FormField id="client-email" label="Email" error={errors.email?.message}>
            <Input id="client-email" {...register("email")} />
          </FormField>
          <datalist id="client-type-options">
            {CLIENT_TYPE_SUGGESTIONS.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save client"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
