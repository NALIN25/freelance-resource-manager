import { useState } from "react";
import { IndianRupee, DollarSign, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { formatCurrency, formatMoneyPair, sumByCurrency } from "@/lib/utils";

export function FinancePage({ assignments }) {
  const [currency, setCurrency] = useState("INR");

  const totalRevenue = sumByCurrency(assignments, (i) => i.client_billing_amount, (i) => i.currency_code);
  const totalCost = sumByCurrency(assignments, (i) => i.developer_cost, (i) => i.currency_code);
  const totalProfit = sumByCurrency(assignments, (i) => i.profit, (i) => i.currency_code);

  const fmt = (val) => currency === "INR" ? formatCurrency(val.INR, "INR") : formatCurrency(val.USD, "USD");
  const fmtHint = (val) => currency === "INR" ? formatCurrency(val.USD, "USD") : formatCurrency(val.INR, "INR");

  const overallMargin = totalRevenue.INR > 0
    ? Math.round((totalProfit.INR / totalRevenue.INR) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <PageHeader
          eyebrow="Finance"
          title="Revenue & Margin"
          description="Assignment billing and developer costs translated into real operating profit."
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

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total Revenue", val: totalRevenue, icon: TrendingUp, bg: "bg-indigo-50 border-indigo-100", text: "text-indigo-700", hint_text: "text-indigo-400" },
          { label: "Total Cost", val: totalCost, icon: TrendingDown, bg: "bg-red-50 border-red-100", text: "text-red-700", hint_text: "text-red-400" },
          { label: "Total Profit", val: totalProfit, icon: Minus, bg: "bg-green-50 border-green-100", text: "text-green-700", hint_text: "text-green-400" },
        ].map(({ label, val, icon: Icon, bg, text, hint_text }) => (
          <div key={label} className={`rounded-xl border p-5 ${bg}`}>
            <div className="flex items-center justify-between mb-3">
              <p className={`text-xs font-semibold uppercase tracking-widest ${text}`}>{label}</p>
              <Icon className={`h-4 w-4 ${text}`} />
            </div>
            <p className={`text-2xl font-bold ${text}`}>{fmt(val)}</p>
            <p className={`text-xs mt-1 ${hint_text}`}>≈ {fmtHint(val)}</p>
          </div>
        ))}
      </div>

      {/* Margin Banner */}
      {assignments.length > 0 && (
        <div className="rounded-xl bg-slate-800 px-6 py-4 flex items-center justify-between">
          <p className="text-slate-300 text-sm">Overall Profit Margin</p>
          <span className={`text-xl font-bold ${overallMargin >= 20 ? "text-green-400" : overallMargin >= 0 ? "text-amber-400" : "text-red-400"}`}>
            {overallMargin}%
          </span>
        </div>
      )}

      {/* Assignment Table */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">Assignment Margin Table</CardTitle>
          <CardDescription>Every assignment with billing, cost, and profit visibility.</CardDescription>
        </CardHeader>
        <CardContent>
          {assignments.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Developer</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Profit</TableHead>
                    <TableHead>Margin</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignments.map((item) => {
                    const revenue = Number(item.client_billing_amount || 0);
                    const cost = Number(item.developer_cost || 0);
                    const profit = Number(item.profit || 0);
                    const margin = revenue ? Math.round((profit / revenue) * 100) : 0;
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <p className="font-medium text-slate-800">{item.requirement?.client?.name ?? "N/A"}</p>
                          <p className="text-xs text-slate-400">{item.requirement?.client?.client_type ?? "Direct Client"}</p>
                        </TableCell>
                        <TableCell className="text-slate-600">{item.requirement?.role ?? "N/A"}</TableCell>
                        <TableCell className="text-slate-600">{item.developer?.name ?? "N/A"}</TableCell>
                        <TableCell className="text-sm">{formatMoneyPair(revenue, item.currency_code)}</TableCell>
                        <TableCell className="text-sm">{formatMoneyPair(cost, item.currency_code)}</TableCell>
                        <TableCell>
                          <Badge variant={profit >= 0 ? "success" : "danger"}>
                            {formatMoneyPair(profit, item.currency_code)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className={`text-sm font-semibold ${margin >= 20 ? "text-green-600" : margin >= 0 ? "text-amber-600" : "text-red-600"}`}>
                            {margin}%
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <EmptyState title="No finance data yet" description="Once you create assignments, revenue, cost, and profit will show up here automatically." />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
