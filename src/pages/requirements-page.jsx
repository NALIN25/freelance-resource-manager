import { useMemo, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { RequirementFormDialog } from "@/components/forms/requirement-form-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatMoneyPair } from "@/lib/utils";

export function RequirementsPage({ requirementsManager, clients }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const filteredRequirements = useMemo(() => {
    return requirementsManager.items.filter((item) => {
      const matchesQuery = [item.role, item.cloud, item.client?.name ?? ""].some((v) =>
        v.toLowerCase().includes(query.toLowerCase())
      );
      const matchesStatus = status === "All" || item.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, requirementsManager.items, status]);

  const open_ = requirementsManager.items.filter((i) => i.status === "Open").length;
  const inProgress = requirementsManager.items.filter((i) => i.status === "In Progress").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Requirements"
        title="Job Requirements"
        description="Track demand across clients, technologies, experience bands, and budgets."
        actionLabel="Add Requirement"
        onAction={() => { setEditingItem(null); setOpen(true); }}
      />

      {/* Quick counts */}
      <div className="flex gap-3 flex-wrap">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          {open_} Open
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
          {inProgress} In Progress
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
          {requirementsManager.items.length} Total
        </span>
      </div>

      <Card className="border-slate-200">
        <CardContent className="space-y-4 p-6">
          <div className="grid gap-3 md:grid-cols-[1fr,200px]">
            <SearchInput value={query} onChange={setQuery} placeholder="Search by role, technology, or client" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)}>
              {["All", "Open", "In Progress", "Closed"].map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </Select>
          </div>

          {filteredRequirements.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Technology</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequirements.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-semibold text-slate-800">{item.role}</TableCell>
                      <TableCell>
                        <p className="text-slate-700">{item.client?.name ?? "N/A"}</p>
                        <p className="text-xs text-slate-400">{item.client?.client_type ?? ""}</p>
                      </TableCell>
                      <TableCell className="text-slate-600">{item.cloud}</TableCell>
                      <TableCell className="text-slate-600">{item.experience_required} yrs</TableCell>
                      <TableCell className="text-sm text-slate-600">{formatMoneyPair(item.budget, item.currency_code)}</TableCell>
                      <TableCell>
                        <Badge variant={item.status === "Closed" ? "success" : item.status === "In Progress" ? "warning" : "accent"}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => { setEditingItem(item); setOpen(true); }}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => requirementsManager.removeItem(item.id)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <EmptyState title="No requirements found" description="Add a role or change the filters to see matching requirements." />
          )}
        </CardContent>
      </Card>

      <RequirementFormDialog
        open={open}
        onOpenChange={setOpen}
        currentItem={editingItem}
        saving={requirementsManager.saving}
        onSubmit={requirementsManager.saveItem}
        clients={clients}
      />
    </div>
  );
}
