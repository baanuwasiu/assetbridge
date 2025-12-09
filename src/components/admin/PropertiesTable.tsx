import { useState } from "react";
import { Link } from "react-router-dom";
import { PropertyDB, useDeleteProperty, useUpdateProperty } from "@/hooks/useProperties";
import { StatusBadge } from "./StatusBadge";
import { MobilePropertyCard } from "./MobilePropertyCard";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/ui/alert-dialog";
import {
  Building2,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  Star,
  StarOff,
  Search,
  Plus,
  SlidersHorizontal
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useIsMobile } from "@/hooks/use-mobile";

interface PropertiesTableProps {
  properties: PropertyDB[];
  isLoading: boolean;
}

export function PropertiesTable({ properties, isLoading }: PropertiesTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const isMobile = useIsMobile();

  const deleteProperty = useDeleteProperty();
  const updateProperty = useUpdateProperty();

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(search.toLowerCase()) ||
      property.reference_code.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || property.status === statusFilter;
    const matchesType = typeFilter === "all" || property.listing_type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleToggleFeatured = (property: PropertyDB) => {
    updateProperty.mutate({
      id: property.id,
      featured: !property.featured
    });
  };

  const handleStatusChange = (property: PropertyDB, newStatus: string) => {
    updateProperty.mutate({
      id: property.id,
      status: newStatus,
      published_at: newStatus === "PUBLISHED" ? new Date().toISOString() : property.published_at
    });
  };

  const formatPrice = (property: PropertyDB) => {
    if (!property.price) return "Price on request";
    return formatCurrency(property.price, property.currency || "NGN");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search properties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button 
            variant="outline" 
            size="icon"
            className="md:hidden shrink-0"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
          <Button variant="gold" asChild className="hidden md:flex">
            <Link to="/admin/properties/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Property
            </Link>
          </Button>
        </div>
        
        {/* Filters - always visible on desktop, toggle on mobile */}
        <div className={`flex flex-wrap gap-2 ${showFilters ? 'flex' : 'hidden md:flex'}`}>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="DRAFT">Draft</SelectItem>
              <SelectItem value="PUBLISHED">Published</SelectItem>
              <SelectItem value="ARCHIVED">Archived</SelectItem>
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full md:w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="FOR_SALE">For Sale</SelectItem>
              <SelectItem value="FOR_RENT">For Rent</SelectItem>
              <SelectItem value="LEASE">Lease</SelectItem>
              <SelectItem value="OFF_PLAN">Off Plan</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredProperties.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-lg">
          <Building2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium text-foreground">No properties found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {properties.length === 0
              ? "Get started by adding your first property."
              : "Try adjusting your search or filters."}
          </p>
          {properties.length === 0 && (
            <Button variant="gold" className="mt-4" asChild>
              <Link to="/admin/properties/new">Add Property</Link>
            </Button>
          )}
        </div>
      ) : isMobile ? (
        /* Mobile: Card Layout */
        <div className="space-y-3">
          {filteredProperties.map((property) => (
            <MobilePropertyCard
              key={property.id}
              property={property}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      ) : (
        /* Desktop: Table Layout */
        <div className="border border-border/50 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProperties.map((property) => (
                <TableRow key={property.id} className="hover:bg-muted/20">
                  <TableCell>
                    <div className="h-12 w-16 rounded-lg bg-muted overflow-hidden">
                      {property.main_image ? (
                        <img
                          src={property.main_image}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <Building2 className="h-5 w-5 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{property.title}</p>
                      <p className="text-sm text-muted-foreground">{property.reference_code}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm capitalize">
                      {property.listing_type.replace("_", " ").toLowerCase()}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">{formatPrice(property)}</TableCell>
                  <TableCell>
                    <StatusBadge status={property.status as "DRAFT" | "PUBLISHED" | "ARCHIVED"} />
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() => handleToggleFeatured(property)}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {property.featured ? (
                        <Star className="h-5 w-5 fill-primary text-primary" />
                      ) : (
                        <StarOff className="h-5 w-5" />
                      )}
                    </button>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(property.updated_at), { addSuffix: true })}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link to={`/properties/${property.slug}`} target="_blank">
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to={`/admin/properties/${property.id}`}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {property.status !== "PUBLISHED" && (
                          <DropdownMenuItem onClick={() => handleStatusChange(property, "PUBLISHED")}>
                            Publish
                          </DropdownMenuItem>
                        )}
                        {property.status !== "DRAFT" && (
                          <DropdownMenuItem onClick={() => handleStatusChange(property, "DRAFT")}>
                            Move to Draft
                          </DropdownMenuItem>
                        )}
                        {property.status !== "ARCHIVED" && (
                          <DropdownMenuItem onClick={() => handleStatusChange(property, "ARCHIVED")}>
                            Archive
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => setDeleteId(property.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )

      /* Mobile FAB */}
      <Link 
        to="/admin/properties/new"
        className="fixed bottom-6 right-6 md:hidden z-50 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
      >
        <Plus className="h-6 w-6" />
      </Link>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Property</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this property? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteId) {
                  deleteProperty.mutate(deleteId);
                  setDeleteId(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
