import { useMemo, useState } from "react";
import { Pencil, Trash2, FileText, ExternalLink } from "lucide-react";
import { DeveloperFormDialog } from "@/components/forms/developer-form-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TECHNOLOGY_SUGGESTIONS } from "@/lib/constants";
import { formatMoneyPair } from "@/lib/utils";

export function DevelopersPage({ developersManager }) {
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const filteredDevelopers = useMemo(() => {
    return developersManager.items.filter((item) => {
      const matchesQuery = [item.name, item.email ?? "", ...(item.skills ?? [])].some((v) => v.toLowerCase().includes(query.toLowerCase()));
      const matchesSkill = skill === "All" || item.skills?.includes(skill);
      const matchesAvailability = availability === "All" || item.availability === availability;
      return matchesQuery && matchesSkill && matchesAvailability;
    });
  }, [availability, developersManager.items, query, skill]);

  const skillOptions = useMemo(() => {
    return ["All", ...new Set([...TECHNOLOGY_SUGGESTIONS, ...developersManager.items.flatMap((item) => item.skills ?? [])])];
  }, [developersManager.items]);

  const available = developersManager.items.filter((d) => d.availability === "Available").length;
  const busy = developersManager.items.filter((d) => d.availability === "Busy").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Developers"
        title="Developer Pool"
        description="Manage your bench — skills, rates, availability, and resumes in one view."
        actionLabel="Add Developer"
        onAction={() => { setEditingItem(null); setOpen(true); }}
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <p className="text-2xl font-bold text-slate-800">{developersManager.items.length}</p>
          <p className="text-xs text-slate-500 mt-1">Total</p>
        </div>
        <div className="bg-green-50 rounded-xl border border-green-200 p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{available}</p>
          <p className="text-xs text-green-600 mt-1">Available</p>
        </div>
        <div className="bg-amber-50 rounded-xl border border-amber-200 p-4 text-center">
          <p className="text-2xl font-bold text-amber-700">{busy}</p>
          <p className="text-xs text-amber-600 mt-1">On Assignment</p>
        </div>
      </div>

      <Card>
        <CardContent className="space-y-4 p-6">
          <div className="grid gap-3 lg:grid-cols-[1fr,180px,180px]">
            <SearchInput value={query} onChange={setQuery} placeholder="Search by name, email or skill" />
            <Select value={skill} onChange={(e) => setSkill(e.target.value)}>
              {skillOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </Select>
            <Select value={availability} onChange={(e) => setAvailability(e.target.value)}>
              {["All", "Available", "Busy"].map((option) => <option key={option} value={option}>{option}</option>)}
            </Select>
          </div>

          {filteredDevelopers.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Developer</TableHead>
                    <TableHead>Skills</TableHead>
                    <TableHead>Exp.</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Resume</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDevelopers.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <p className="font-semibold text-slate-800">{item.name}</p>
                          {item.email && <p className="text-xs text-slate-400">{item.email}</p>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {item.skills?.slice(0, 3).map((s) => <Badge key={s}>{s}</Badge>)}
                          {item.skills?.length > 3 && <Badge variant="secondary">+{item.skills.length - 3}</Badge>}
                        </div>
                      </TableCell>
                      <TableCell>{item.experience} yrs</TableCell>
                      <TableCell className="text-sm">{formatMoneyPair(item.rate, item.currency_code)} / {item.rate_type?.toLowerCase()}</TableCell>
                      <TableCell>
                        <Badge variant={item.availability === "Available" ? "success" : "warning"}>{item.availability}</Badge>
                      </TableCell>
                      <TableCell>
                        {item.resume_url ? (
                          <a href={item.resume_url} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800">
                            <FileText className="h-3.5 w-3.5" />View
                          </a>
                        ) : (
                          <span className="text-xs text-slate-300">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => { setEditingItem(item); setOpen(true); }}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => developersManager.removeItem(item.id)}>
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
            <EmptyState title="No developers found" description="Add developers or adjust the search and filter values." />
          )}
        </CardContent>
      </Card>

      <DeveloperFormDialog
        open={open}
        onOpenChange={setOpen}
        currentItem={editingItem}
        saving={developersManager.saving}
        onSubmit={developersManager.saveItem}
      />
    </div>
  );
}
