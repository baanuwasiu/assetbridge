import { Link } from "react-router-dom";
import { DashboardStats } from "@/components/admin/DashboardStats";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useProperties } from "@/hooks/useProperties";
import { useLeads } from "@/hooks/useLeads";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Building2, Users } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function Dashboard() {
  const { data: properties, isLoading: propertiesLoading } = useProperties();
  const { data: leads, isLoading: leadsLoading } = useLeads();

  const stats = {
    totalProperties: properties?.length || 0,
    publishedProperties: properties?.filter(p => p.status === "PUBLISHED").length || 0,
    totalLeads: leads?.length || 0,
    newLeads: leads?.filter(l => l.status === "NEW").length || 0,
    monthlyViews: 12450,
    conversionRate: 3.2
  };

  const recentLeads = leads?.slice(0, 5) || [];
  const recentProperties = properties?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back. Here's an overview of your listings.</p>
      </div>

      {propertiesLoading || leadsLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="border-border/50">
              <CardHeader className="pb-2">
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <DashboardStats stats={stats} />
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Leads */}
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Recent Leads
              </CardTitle>
              <CardDescription>Latest inquiries from potential clients</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/leads">
                View all <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {leadsLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-32 mb-2" />
                      <Skeleton className="h-3 w-48" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentLeads.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No leads yet</p>
            ) : (
              <div className="space-y-4">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-muted/30">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{lead.full_name}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {lead.properties?.title || "General inquiry"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={lead.status as "NEW" | "IN_PROGRESS" | "CONTACTED" | "QUALIFIED" | "NOT_INTERESTED" | "CONVERTED"} />
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Properties */}
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                Recent Properties
              </CardTitle>
              <CardDescription>Latest property listings</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/properties">
                View all <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {propertiesLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-40 mb-2" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentProperties.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No properties yet</p>
                <Button variant="gold" size="sm" asChild>
                  <Link to="/admin/properties/new">Add Your First Property</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {recentProperties.map((property) => (
                  <div key={property.id} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                        {property.main_image ? (
                          <img
                            src={property.main_image}
                            alt={property.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Building2 className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{property.title}</p>
                        <p className="text-sm text-muted-foreground">{property.reference_code}</p>
                      </div>
                    </div>
                    <StatusBadge status={property.status as "DRAFT" | "PUBLISHED" | "ARCHIVED"} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
