import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload, FileText, X } from "lucide-react";
import { CURRENCY_OPTIONS, DEVELOPER_AVAILABILITY, RATE_TYPES, TECHNOLOGY_SUGGESTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/forms/form-field";
import { TagInput } from "@/components/forms/tag-input";
import { uploadResume } from "@/lib/api";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(2, "Developer name is required."),
  skills: z.array(z.string()).min(1, "Choose at least one skill."),
  experience: z.coerce.number().min(0, "Experience must be at least 0."),
  rate: z.coerce.number().min(0, "Rate must be at least 0."),
  currency_code: z.string().min(1, "Currency is required."),
  rate_type: z.string().min(1, "Rate type is required."),
  availability: z.string().min(1, "Availability is required."),
  email: z.string().email("Valid email required.").optional().or(z.literal("")),
  phone: z.string().optional(),
  linkedin: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  notes: z.string().optional(),
});

export function DeveloperFormDialog({ open, onOpenChange, onSubmit, currentItem, saving }) {
  const [resumeFile, setResumeFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "", skills: [], experience: 0, rate: 0,
      currency_code: CURRENCY_OPTIONS[0], rate_type: RATE_TYPES[0],
      availability: DEVELOPER_AVAILABILITY[0], email: "", phone: "", linkedin: "", notes: ""
    }
  });

  const selectedSkills = watch("skills");

  useEffect(() => {
    reset({
      name: currentItem?.name ?? "",
      skills: currentItem?.skills ?? [],
      experience: currentItem?.experience ?? 0,
      rate: currentItem?.rate ?? 0,
      currency_code: currentItem?.currency_code ?? CURRENCY_OPTIONS[0],
      rate_type: currentItem?.rate_type ?? RATE_TYPES[0],
      availability: currentItem?.availability ?? DEVELOPER_AVAILABILITY[0],
      email: currentItem?.email ?? "",
      phone: currentItem?.phone ?? "",
      linkedin: currentItem?.linkedin ?? "",
      notes: currentItem?.notes ?? ""
    });
    setResumeFile(null);
  }, [currentItem, reset]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) {
      toast.error("Only PDF or Word documents are accepted.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File must be under 5MB.");
      return;
    }
    setResumeFile(file);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{currentItem?.id ? "Edit Developer" : "Add Developer"}</DialogTitle>
          <DialogDescription>Track skill coverage, availability, and rate so assignments stay profitable.</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={handleSubmit(async (values) => {
            let resumeUrl = currentItem?.resume_url ?? null;
            if (resumeFile && currentItem?.id) {
              setUploading(true);
              const { data, error } = await uploadResume(currentItem.id, resumeFile);
              setUploading(false);
              if (error) { toast.error("Resume upload failed: " + error.message); return; }
              resumeUrl = data.url;
            }
            const payload = { ...values, ...(resumeUrl ? { resume_url: resumeUrl } : {}) };
            const success = await onSubmit(payload, currentItem);
            if (success) onOpenChange(false);
          })}
        >
          {/* Basic Info */}
          <FormField id="dev-name" label="Full Name" error={errors.name?.message}>
            <Input id="dev-name" placeholder="e.g. Rohan Sharma" {...register("name")} />
          </FormField>
          <TagInput
            label="Skills / Technologies"
            value={selectedSkills}
            suggestions={TECHNOLOGY_SUGGESTIONS}
            placeholder="Type a technology and press Enter"
            onChange={(nextSkills) => setValue("skills", nextSkills, { shouldValidate: true })}
            error={errors.skills?.message}
          />
          <FormField id="dev-email" label="Email (optional)" error={errors.email?.message}>
            <Input id="dev-email" type="email" placeholder="dev@example.com" {...register("email")} />
          </FormField>
          <FormField id="dev-phone" label="Phone (optional)" error={errors.phone?.message}>
            <Input id="dev-phone" placeholder="+91 98765 43210" {...register("phone")} />
          </FormField>
          <FormField id="dev-linkedin" label="LinkedIn URL (optional)" error={errors.linkedin?.message} className="md:col-span-2">
            <Input id="dev-linkedin" placeholder="https://linkedin.com/in/..." {...register("linkedin")} />
          </FormField>

          {/* Rate & Availability */}
          <FormField id="dev-experience" label="Experience (years)" error={errors.experience?.message}>
            <Input id="dev-experience" type="number" step="0.5" {...register("experience")} />
          </FormField>
          <FormField id="dev-rate" label="Rate" error={errors.rate?.message}>
            <Input id="dev-rate" type="number" placeholder="0" {...register("rate")} />
          </FormField>
          <FormField id="dev-currency" label="Currency" error={errors.currency_code?.message}>
            <Select id="dev-currency" {...register("currency_code")}>
              <option value="INR">₹ INR — Indian Rupee</option>
              <option value="USD">$ USD — US Dollar</option>
            </Select>
          </FormField>
          <FormField id="dev-rate-type" label="Rate Type" error={errors.rate_type?.message}>
            <Select id="dev-rate-type" {...register("rate_type")}>
              {RATE_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
            </Select>
          </FormField>
          <FormField id="dev-availability" label="Availability" error={errors.availability?.message}>
            <Select id="dev-availability" {...register("availability")}>
              {DEVELOPER_AVAILABILITY.map((option) => <option key={option} value={option}>{option}</option>)}
            </Select>
          </FormField>

          {/* Notes */}
          <FormField id="dev-notes" label="Notes (optional)" error={errors.notes?.message} className="md:col-span-2">
            <textarea
              id="dev-notes"
              rows={2}
              placeholder="Additional notes about this developer..."
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              {...register("notes")}
            />
          </FormField>

          {/* Resume Upload */}
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-slate-700 mb-2">Resume (PDF or Word, max 5MB)</p>
            <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFileChange} />
            {currentItem?.resume_url ? (
              <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <FileText className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span className="text-sm text-green-700 flex-1 truncate">Resume uploaded</span>
                <a href={currentItem.resume_url} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 hover:underline">View</a>
                <button type="button" onClick={() => fileInputRef.current?.click()} className="text-xs text-slate-500 hover:text-slate-700">Replace</button>
              </div>
            ) : resumeFile ? (
              <div className="flex items-center gap-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                <FileText className="h-4 w-4 text-indigo-600 flex-shrink-0" />
                <span className="text-sm text-indigo-700 flex-1 truncate">{resumeFile.name}</span>
                <button type="button" onClick={() => setResumeFile(null)}><X className="h-4 w-4 text-slate-400" /></button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-200 rounded-lg text-sm text-slate-500 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
              >
                <Upload className="h-4 w-4" />
                Click to upload resume
              </button>
            )}
            {!currentItem?.id && resumeFile && (
              <p className="text-xs text-amber-600 mt-1">⚠ Resume will be uploaded after the developer profile is saved.</p>
            )}
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={saving || uploading}>
              {uploading ? "Uploading..." : saving ? "Saving..." : "Save Developer"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
