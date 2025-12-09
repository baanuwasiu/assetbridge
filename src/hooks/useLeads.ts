import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface LeadDB {
  id: string;
  property_id: string | null;
  full_name: string;
  email: string | null;
  phone_number: string | null;
  preferred_contact_method: string;
  message: string;
  lead_source: string;
  status: string;
  assigned_to_user_id: string | null;
  tags: string[];
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
  last_contacted_at: string | null;
}

export interface LeadWithProperty extends LeadDB {
  properties?: {
    id: string;
    title: string;
    slug: string;
    reference_code: string;
  } | null;
}

export function useLeads() {
  return useQuery({
    queryKey: ["admin-leads"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("leads")
        .select(`
          *,
          properties (
            id,
            title,
            slug,
            reference_code
          )
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as LeadWithProperty[];
    }
  });
}

export function useLead(id: string) {
  return useQuery({
    queryKey: ["admin-lead", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("leads")
        .select(`
          *,
          properties (
            id,
            title,
            slug,
            reference_code
          )
        `)
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as LeadWithProperty | null;
    },
    enabled: !!id
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...lead }: Partial<LeadDB> & { id: string }) => {
      const { data, error } = await supabase
        .from("leads")
        .update(lead)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-leads"] });
      queryClient.invalidateQueries({ queryKey: ["admin-lead", variables.id] });
      toast({ title: "Lead updated successfully" });
    },
    onError: (error: Error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  });
}

export function useDeleteLead() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("leads")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-leads"] });
      toast({ title: "Lead deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  });
}
