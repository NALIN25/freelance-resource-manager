import { AdminProfileForm } from "@/components/forms/admin-profile-form";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, IndianRupee, DollarSign, Upload } from "lucide-react";

export function SettingsPage({ profile, email, onSave, saving }) {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin"
        title="Profile & Settings"
        description="Manage admin information for your account, business brand, and contact profile."
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
        <AdminProfileForm profile={profile} email={email} onSubmit={onSave} saving={saving} />

        <div className="space-y-4">
          {/* Currency Info */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <div className="flex gap-1">
                  <IndianRupee className="h-4 w-4 text-indigo-500" />
                  <DollarSign className="h-4 w-4 text-indigo-500" />
                </div>
                Currency Support
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-500 space-y-2">
              <p>Resource Manager supports both <strong className="text-slate-700">₹ INR</strong> and <strong className="text-slate-700">$ USD</strong> throughout the app.</p>
              <p>All financial displays show both currencies simultaneously using a built-in conversion helper (₹83 = $1). Use the INR / USD toggle on Dashboard and Finance pages to switch your preferred view.</p>
            </CardContent>
          </Card>

          {/* Resume Info */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Upload className="h-4 w-4 text-indigo-500" />
                Resume Uploads
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-500 space-y-2">
              <p>You can now upload a <strong className="text-slate-700">PDF or Word resume</strong> for each developer directly from their profile.</p>
              <p>Resumes are stored in Supabase Storage under the <code className="bg-slate-100 px-1 rounded text-xs">developer-resumes</code> bucket. Make sure the bucket exists and is public — see the setup guide.</p>
            </CardContent>
          </Card>

          {/* General Tips */}
          <Card className="border-slate-200 bg-indigo-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Info className="h-4 w-4 text-indigo-500" />
                Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-500 space-y-2">
              <p>Skills and technologies in requirements and developer profiles are open-ended — type your own and reuse them in filters later.</p>
              <p>The Finance page margin is colour-coded: <span className="text-green-600 font-medium">green ≥ 20%</span>, <span className="text-amber-600 font-medium">amber ≥ 0%</span>, <span className="text-red-600 font-medium">red = negative</span>.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
