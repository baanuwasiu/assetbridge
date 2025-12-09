import { useProperties } from "@/hooks/useProperties";
import { PropertiesTable } from "@/components/admin/PropertiesTable";

export default function Properties() {
  const { data: properties, isLoading } = useProperties();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-semibold text-foreground">Properties</h1>
        <p className="text-muted-foreground">Manage your property listings</p>
      </div>

      <PropertiesTable properties={properties || []} isLoading={isLoading} />
    </div>
  );
}
