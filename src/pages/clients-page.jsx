import { useMemo, useState } from "react";
import { Pencil, Trash2, Building2 } from "lucide-react";
import { ClientFormDialog } from "@/components/forms/client-form-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const TYPE_COLORS = {
  "Direct Client": "accent",
  "Contract": "warning",
  "Agency": "secondary",
};

export function ClientsPage({ clientsManager }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const filteredClients = useMemo(() => {
    const q = query.toLowerCase();
    return clientsManager.items.filter((client) =>
      [client.name, client.client_type ?? "", client.contact_person, client.email].some((v) =>
        v.toLowerCase().includes(q)
      )
    );
  }, [clientsManager.items, query]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Clients"
        title="Client Directory"
        description="Searchable record of clients and contacts — the backbone of your requirements pipeline."
        actionLabel="Add Client"
        onAction={() => { setEditingItem(null); setOpen(true); }}
      />

      <Card className="border-slate-200">
        <CardContent className="space-y-4 p-6">
          <SearchInput value={query} onChange={setQuery} placeholder="Search by client name, type, contact or email" />

          {filteredClients.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0">
                            <Building2 className="h-3.5 w-3.5 text-indigo-500" />
                          </div>
                          <span className="font-semibold text-slate-800">{client.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={TYPE_COLORS[client.client_type] ?? "secondary"}>
                          {client.client_type ?? "Direct Client"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-600">{client.contact_person}</TableCell>
                      <TableCell>
                        <a href={`mailto:${client.email}`} className="text-indigo-600 hover:underline text-sm">
                          {client.email}
                        </a>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => { setEditingItem(client); setOpen(true); }}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => clientsManager.removeItem(client.id)}>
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
            <EmptyState title="No clients found" description="Add your first client or refine the search to find an existing record." />
          )}
        </CardContent>
      </Card>

      <ClientFormDialog
        open={open}
        onOpenChange={setOpen}
        currentItem={editingItem}
        saving={clientsManager.saving}
        onSubmit={clientsManager.saveItem}
      />
    </div>
  );
}
