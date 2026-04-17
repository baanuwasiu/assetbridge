import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export type JobOpening = Tables<"job_openings">;

export function useJobOpenings(includeInactive = false) {
  return useQuery({
    queryKey: ["job_openings", { includeInactive }],
    queryFn: async () => {
      let query = supabase
        .from("job_openings")
        .select("*")
        .order("posted_at", { ascending: false });
      if (!includeInactive) query = query.eq("active", true);
      const { data, error } = await query;
      if (error) throw error;
      return data as JobOpening[];
    },
  });
}

export function useUpsertJobOpening() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (
      payload: TablesInsert<"job_openings"> | (TablesUpdate<"job_openings"> & { id: string })
    ) => {
      if ("id" in payload && payload.id) {
        const { id, ...rest } = payload;
        const { data, error } = await supabase
          .from("job_openings")
          .update(rest)
          .eq("id", id)
          .select()
          .single();
        if (error) throw error;
        return data;
      }
      const { data, error } = await supabase
        .from("job_openings")
        .insert(payload as TablesInsert<"job_openings">)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["job_openings"] }),
  });
}

export function useDeleteJobOpening() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("job_openings").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["job_openings"] }),
  });
}
