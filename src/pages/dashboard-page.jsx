import { useMemo, useState } from "react";
import { TrendingUp, Users, ClipboardList, Code2, DollarSign, IndianRupee } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { formatCurrency, formatMoneyPair, sumByCurrency } from "@/lib/utils";

function StatCard({ label, value, hint, icon: Icon, color = "indigo" }) {
  const colors = {
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    green: "bg-green-50 text-green-600 border-green-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100",
  };
  return (
    <Card className="border-slate-200 bg-white hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">{label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-800">{value}</p>
            {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
          </div>
          {Icon && (
            <div className={`rounded-xl border p-2.5 ${colors[color]}`}>
              <Icon className="h-4 w-4" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function DashboardPage({ clients, requirements, developers, assignments, profile }) {
  const [currency, setCurrency] = useState("INR");

  const totalRevenue = sumByCurrency(assignments, (i) => i.client_billing_amount, (i) => i.currency_code);
  const totalProfit = sumByCurrency(assignments, (i) => i.profit, (i) => i.currency_code);
  const activeRequirements = requirements.filter((i) => i.status !== "Closed").length;
  const availableDevelopers = developers.filter((i) => i.availability === "Available").length;
  const recentAssignments = assignments.slice(0, 5);

  const reqByStatus = useMemo(() => ({
    Open: requirements.filter((i) => i.status === "Open").length,
    "In Progress": requirements.filter((i) => i.status === "In Progress").length,
    Closed: requirements.filter((i) => i.status === "Closed").length,
  }), [requirements]);

  const revenueDisplay = currency === "INR"
    ? formatCurrency(totalRevenue.INR, "INR")
    : formatCurrency(totalRevenue.USD, "USD");
  const revenueHint = currency === "INR"
    ? formatCurrency(totalRevenue.USD, "USD")
    : formatCurrency(totalRevenue.INR, "INR");

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <PageHeader
          eyebrow="Overview"
          title={`Welcome back${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}!`}
          description={`Resource snapshot for ${profile?.company_name ?? "your workspace"} — clients, demand, bench, and revenue at a glance.`}
        />
        {/* Currency Toggle */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1 self-start md:self-auto shrink-0">
          <button
            onClick={() => setCurrency("INR")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              currency === "INR" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <IndianRupee className="h-3.5 w-3.5" /> INR
          </button>
          <button
            onClick={() => setCurrency("USD")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              currency === "USD" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <DollarSign className="h-3.5 w-3.5" /> USD
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Clients" value={clients.length} icon={Users} color="indigo" />
        <StatCard label="Active Requirements" value={activeRequirements} icon={ClipboardList} color="amber" />
        <StatCard label="Available Developers" value={availableDevelopers} icon={Code2} color="green" />
        <StatCard
          label="Total Revenue"
          value={revenueDisplay}
          hint={`≈ ${revenueHint}`}
          icon={TrendingUp}
          color="purple"
        />
      </div>

      {/* Profit banner */}
      {assignments.length > 0 && (
        <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 p-5 flex items-center justify-between">
          <div>
            <p className="text-indigo-200 text-xs font-semibold uppercase tracking-widest">Total Profit</p>
            <p className="text-white text-2xl font-bold mt-1">
              {currency === "INR" ? formatCurrency(totalProfit.INR, "INR") : formatCurrency(totalProfit.USD, "USD")}
            </p>
            <p className="text-indigo-200 text-xs mt-0.5">
              {currency === "INR" ? `≈ ${formatCurrency(totalProfit.USD, "USD")}` : `≈ ${formatCurrency(totalProfit.INR, "INR")}`}
            </p>
          </div>
          <div className="text-right">
            <p className="text-indigo-200 text-xs">Margin</p>
            <p className="text-white text-xl font-bold">
              {totalRevenue.INR > 0 ? `${Math.round((totalProfit.INR / totalRevenue.INR) * 100)}%` : "—"}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.5fr,1fr]">
        {/* Recent Assignments */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-800">Recent Assignments</CardTitle>
            <CardDescription>Latest billing activity across staffing work.</CardDescription>
          </CardHeader>
          <CardContent>
            {recentAssignments.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Developer</TableHead>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Billing</TableHead>
                    <TableHead>Profit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentAssignments.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="font-medium text-slate-800">{a.developer?.name ?? "N/A"}</TableCell>
                      <TableCell className="text-slate-500">{a.requirement?.role ?? "N/A"}</TableCell>
                      <TableCell className="text-sm">{formatMoneyPair(a.client_billing_amount, a.currency_code)}</TableCell>
                      <TableCell>
                        <Badge variant={Number(a.profit) >= 0 ? "success" : "danger"}>
                          {formatMoneyPair(a.profit, a.currency_code)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <EmptyState title="No assignments yet" description="Create your first assignment to start tracking revenue and margin." />
            )}
          </CardContent>
        </Card>

        {/* Requirement Pipeline */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-800">Requirement Pipeline</CardTitle>
            <CardDescription>Status breakdown of current job demand.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { status: "Open", color: "bg-blue-50 border-blue-100", textColor: "text-blue-700", badge: "accent" },
              { status: "In Progress", color: "bg-amber-50 border-amber-100", textColor: "text-amber-700", badge: "warning" },
              { status: "Closed", color: "bg-green-50 border-green-100", textColor: "text-green-700", badge: "success" },
            ].map(({ status, color, textColor, badge }) => {
              const count = reqByStatus[status];
              const pct = requirements.length ? Math.round((count / requirements.length) * 100) : 0;
              return (
                <div key={status} className={`flex items-center justify-between rounded-xl border p-4 ${color}`}>
                  <div>
                    <p className={`font-semibold text-sm ${textColor}`}>{status}</p>
                    <div className="mt-1.5 h-1.5 w-32 rounded-full bg-white/70">
                      <div className="h-1.5 rounded-full bg-current opacity-40" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <Badge variant={badge}>{count}</Badge>
                </div>
              );
            })}
            {requirements.length === 0 && (
              <EmptyState title="No requirements" description="Add requirements to see pipeline stats." />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
