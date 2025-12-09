import { useState } from "react";
import { Link } from "react-router-dom";
import { LeadWithProperty, useDeleteLead, useUpdateLead } from "@/hooks/useLeads";
import { StatusBadge } from "./StatusBadge";
import { MobileLeadCard } from "./MobileLeadCard";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Users,
  MoreHorizontal,
  Trash2,
  Search,
  Mail,
  Phone,
  MessageSquare,
  Building2,
  Calendar,
  User,
  SlidersHorizontal
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { useIsMobile } from "@/hooks/use-mobile";

interface LeadsTableProps {
  leads: LeadWithProperty[];
  isLoading: boolean;
}

export function LeadsTable({ leads, isLoading }: LeadsTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<LeadWithProperty | null>(null);
  const [notes, setNotes] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const isMobile = useIsMobile();

  const deleteLead = useDeleteLead();
  const updateLead = useUpdateLead();

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.full_name.toLowerCase().includes(search.toLowerCase()) ||
      (lead.email?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    const matchesSource = sourceFilter === "all" || lead.lead_source === sourceFilter;
    return matchesSearch && matchesStatus && matchesSource;
  });

  const handleStatusChange = (lead: LeadWithProperty, newStatus: string) => {
    updateLead.mutate({
      id: lead.id,
      status: newStatus,
      last_contacted_at: ["CONTACTED", "QUALIFIED", "CONVERTED"].includes(newStatus)
        ? new Date().toISOString()
        : lead.last_contacted_at
    });
  };

  const handleSaveNotes = () => {
    if (selectedLead) {
      updateLead.mutate({
        id: selectedLead.id,
        internal_notes: notes
      });
    }
  };

  const openLeadDetails = (lead: LeadWithProperty) => {
    setSelectedLead(lead);
    setNotes(lead.internal_notes || "");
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
              placeholder="Search leads..."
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
        </div>
        
        {/* Filters */}
        <div className={`flex flex-wrap gap-2 ${showFilters ? 'flex' : 'hidden md:flex'}`}>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="NEW">New</SelectItem>
              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
              <SelectItem value="CONTACTED">Contacted</SelectItem>
              <SelectItem value="QUALIFIED">Qualified</SelectItem>
              <SelectItem value="NOT_INTERESTED">Not Interested</SelectItem>
              <SelectItem value="CONVERTED">Converted</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger className="w-full md:w-[160px]">
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="WEBSITE_FORM">Website Form</SelectItem>
              <SelectItem value="WHATSAPP_LINK">WhatsApp</SelectItem>
              <SelectItem value="PHONE_CALL">Phone Call</SelectItem>
              <SelectItem value="MANUAL_ENTRY">Manual Entry</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredLeads.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-lg">
          <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium text-foreground">No leads found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {leads.length === 0
              ? "Leads will appear here when visitors submit inquiries."
              : "Try adjusting your search or filters."}
          </p>
        </div>
      ) : isMobile ? (
        /* Mobile: Card Layout */
        <div className="space-y-3">
          {filteredLeads.map((lead) => (
            <MobileLeadCard
              key={lead.id}
              lead={lead}
              onDelete={setDeleteId}
              onOpen={openLeadDetails}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      ) : (
        /* Desktop: Table Layout */
        <div className="border border-border/50 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead>Contact</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow
                  key={lead.id}
                  className="hover:bg-muted/20 cursor-pointer"
                  onClick={() => openLeadDetails(lead)}
                >
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{lead.full_name}</p>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        {lead.email && (
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {lead.email}
                          </span>
                        )}
                        {lead.phone_number && (
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {lead.phone_number}
                          </span>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {lead.properties ? (
                      <Link
                        to={`/properties/${lead.properties.slug}`}
                        target="_blank"
                        className="text-primary hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {lead.properties.title}
                      </Link>
                    ) : (
                      <span className="text-muted-foreground">General inquiry</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm capitalize">
                      {lead.lead_source.replace("_", " ").toLowerCase()}
                    </span>
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Select
                      value={lead.status}
                      onValueChange={(value) => handleStatusChange(lead, value)}
                    >
                      <SelectTrigger className="w-[140px] h-8">
                        <StatusBadge status={lead.status as "NEW" | "IN_PROGRESS" | "CONTACTED" | "QUALIFIED" | "NOT_INTERESTED" | "CONVERTED"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NEW">New</SelectItem>
                        <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                        <SelectItem value="CONTACTED">Contacted</SelectItem>
                        <SelectItem value="QUALIFIED">Qualified</SelectItem>
                        <SelectItem value="NOT_INTERESTED">Not Interested</SelectItem>
                        <SelectItem value="CONVERTED">Converted</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openLeadDetails(lead)}>
                          View Details
                        </DropdownMenuItem>
                        {lead.email && (
                          <DropdownMenuItem asChild>
                            <a href={`mailto:${lead.email}`}>
                              <Mail className="mr-2 h-4 w-4" />
                              Send Email
                            </a>
                          </DropdownMenuItem>
                        )}
                        {lead.phone_number && (
                          <DropdownMenuItem asChild>
                            <a href={`tel:${lead.phone_number}`}>
                              <Phone className="mr-2 h-4 w-4" />
                              Call
                            </a>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => setDeleteId(lead.id)}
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
      )}

      {/* Lead Detail Sheet */}
      <Sheet open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selectedLead && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  {selectedLead.full_name}
                </SheetTitle>
                <SheetDescription>
                  Lead submitted {format(new Date(selectedLead.created_at), "PPP 'at' p")}
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Contact Info */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-foreground">Contact Information</h4>
                  <div className="space-y-2">
                    {selectedLead.email && (
                      <a
                        href={`mailto:${selectedLead.email}`}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        {selectedLead.email}
                      </a>
                    )}
                    {selectedLead.phone_number && (
                      <a
                        href={`tel:${selectedLead.phone_number}`}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                        {selectedLead.phone_number}
                      </a>
                    )}
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MessageSquare className="h-4 w-4" />
                      Prefers: {selectedLead.preferred_contact_method.toLowerCase()}
                    </p>
                  </div>
                </div>

                {/* Property */}
                {selectedLead.properties && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-foreground">Property of Interest</h4>
                    <Link
                      to={`/properties/${selectedLead.properties.slug}`}
                      target="_blank"
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <Building2 className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">{selectedLead.properties.title}</p>
                        <p className="text-sm text-muted-foreground">{selectedLead.properties.reference_code}</p>
                      </div>
                    </Link>
                  </div>
                )}

                {/* Message */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-foreground">Message</h4>
                  <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg">
                    {selectedLead.message}
                  </p>
                </div>

                {/* Status */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-foreground">Status</h4>
                  <Select
                    value={selectedLead.status}
                    onValueChange={(value) => {
                      handleStatusChange(selectedLead, value);
                      setSelectedLead({ ...selectedLead, status: value });
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NEW">New</SelectItem>
                      <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                      <SelectItem value="CONTACTED">Contacted</SelectItem>
                      <SelectItem value="QUALIFIED">Qualified</SelectItem>
                      <SelectItem value="NOT_INTERESTED">Not Interested</SelectItem>
                      <SelectItem value="CONVERTED">Converted</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Timeline */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-foreground">Timeline</h4>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Created: {format(new Date(selectedLead.created_at), "PPP")}
                    </p>
                    {selectedLead.last_contacted_at && (
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        Last contacted: {format(new Date(selectedLead.last_contacted_at), "PPP")}
                      </p>
                    )}
                  </div>
                </div>

                {/* Internal Notes */}
                <div className="space-y-3">
                  <Label htmlFor="notes">Internal Notes</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add notes about this lead..."
                    rows={4}
                  />
                  <Button onClick={handleSaveNotes} variant="outline" size="sm">
                    Save Notes
                  </Button>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-border">
                  {selectedLead.email && (
                    <Button variant="outline" asChild className="flex-1">
                      <a href={`mailto:${selectedLead.email}`}>
                        <Mail className="mr-2 h-4 w-4" />
                        Email
                      </a>
                    </Button>
                  )}
                  {selectedLead.phone_number && (
                    <Button variant="outline" asChild className="flex-1">
                      <a href={`tel:${selectedLead.phone_number}`}>
                        <Phone className="mr-2 h-4 w-4" />
                        Call
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Lead</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this lead? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteId) {
                  deleteLead.mutate(deleteId);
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
