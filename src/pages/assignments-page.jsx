import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { AssignmentFormDialog } from "@/components/forms/assignment-form-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatMoneyPair } from "@/lib/utils";

export function AssignmentsPage({ assignmentsManager, developers, requirements }) {
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const active = assignmentsManager.items.filter((i) => !i.end_date || new Date(i.end_date) >= new Date()).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Assignments"
        title="Developer Assignments"
        description="Match developers to active requirements — track billing, cost, and delivery dates."
        actionLabel="New Assignment"
        onAction={() => { setEditingItem(null); setOpen(true); }}
      />

      {assignmentsManager.items.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            {assignmentsManager.items.length} Total
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 border border-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            {active} Active
          </span>
        </div>
      )}

      <Card className="border-slate-200">
        <CardContent className="p-6">
          {assignmentsManager.items.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Developer</TableHead>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Billing</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Profit</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignmentsManager.items.map((item) => {
                    const isActive = !item.end_date || new Date(item.end_date) >= new Date();
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isActive ? "bg-green-500" : "bg-slate-300"}`} />
                            <span className="font-semibold text-slate-800">{item.developer?.name ?? "N/A"}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-slate-700">{item.requirement?.role ?? "N/A"}</p>
                          <p className="text-xs text-slate-400">{item.requirement?.cloud ?? ""}</p>
                        </TableCell>
                        <TableCell>
                          <p className="text-slate-700">{item.requirement?.client?.name ?? "N/A"}</p>
                          <p className="text-xs text-slate-400">{item.requirement?.client?.client_type ?? "Direct Client"}</p>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm text-slate-700">{formatDate(item.start_date)}</p>
                          <p className="text-xs text-slate-400">→ {formatDate(item.end_date)}</p>
                        </TableCell>
                        <TableCell className="text-sm">{formatMoneyPair(item.client_billing_amount, item.currency_code)}</TableCell>
                        <TableCell className="text-sm">{formatMoneyPair(item.developer_cost, item.currency_code)}</TableCell>
                        <TableCell>
                          <Badge variant={Number(item.profit) >= 0 ? "success" : "danger"}>
                            {formatMoneyPair(item.profit, item.currency_code)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" onClick={() => { setEditingItem(item); setOpen(true); }}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => assignmentsManager.removeItem(item.id)}>
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <EmptyState title="No assignments yet" description="Create your first developer-to-requirement assignment to unlock finance tracking." />
          )}
        </CardContent>
      </Card>

      <AssignmentFormDialog
        open={open}
        onOpenChange={setOpen}
        currentItem={editingItem}
        saving={assignmentsManager.saving}
        onSubmit={assignmentsManager.saveItem}
        developers={developers}
        requirements={requirements}
      />
    </div>
  );
}
