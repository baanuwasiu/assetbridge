import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface PropertyDB {
  id: string;
  title: string;
  slug: string;
  reference_code: string;
  status: string;
  listing_type: string;
  property_type: string;
  description: string | null;
  short_description: string | null;
  price: number | null;
  price_label: string;
  currency: string;
  payment_frequency: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  parking_spaces: number | null;
  toilets: number | null;
  total_area: number | null;
  area_unit: string;
  year_built: number | null;
  furnishing: string | null;
  featured: boolean;
  priority_score: number;
  availability_status: string;
  location: Record<string, unknown>;
  amenities: string[];
  features: string[];
  main_image: string | null;
  gallery_images: string[];
  created_at: string;
  updated_at: string;
  published_at: string | null;
  created_by: string | null;
}

export function useProperties() {
  return useQuery({
    queryKey: ["admin-properties"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as PropertyDB[];
    }
  });
}

export function useProperty(id: string) {
  return useQuery({
    queryKey: ["admin-property", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as PropertyDB | null;
    },
    enabled: !!id
  });
}

export function useCreateProperty() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (property: Omit<PropertyDB, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase
        .from("properties")
        .insert(property as never)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-properties"] });
      toast({ title: "Property created successfully" });
    },
    onError: (error: Error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  });
}

export function useUpdateProperty() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...property }: Partial<PropertyDB> & { id: string }) => {
      const { data, error } = await supabase
        .from("properties")
        .update(property as never)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-properties"] });
      queryClient.invalidateQueries({ queryKey: ["admin-property", variables.id] });
      toast({ title: "Property updated successfully" });
    },
    onError: (error: Error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  });
}

export function useDeleteProperty() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("properties")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-properties"] });
      toast({ title: "Property deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  });
}
