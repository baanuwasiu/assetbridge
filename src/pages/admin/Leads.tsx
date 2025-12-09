import { useLeads } from "@/hooks/useLeads";
import { LeadsTable } from "@/components/admin/LeadsTable";

export default function Leads() {
  const { data: leads, isLoading } = useLeads();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-semibold text-foreground">Leads</h1>
        <p className="text-muted-foreground">Manage inquiries and potential clients</p>
      </div>

      <LeadsTable leads={leads || []} isLoading={isLoading} />
    </div>
  );
}
