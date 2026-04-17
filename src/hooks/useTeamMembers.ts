import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export type TeamMember = Tables<"team_members">;

export function useTeamMembers(includeInactive = false) {
  return useQuery({
    queryKey: ["team_members", { includeInactive }],
    queryFn: async () => {
      let query = supabase
        .from("team_members")
        .select("*")
        .order("sort_order", { ascending: true });
      if (!includeInactive) query = query.eq("active", true);
      const { data, error } = await query;
      if (error) throw error;
      return data as TeamMember[];
    },
  });
}

export function useUpsertTeamMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (
      payload: TablesInsert<"team_members"> | (TablesUpdate<"team_members"> & { id: string })
    ) => {
      if ("id" in payload && payload.id) {
        const { id, ...rest } = payload;
        const { data, error } = await supabase
          .from("team_members")
          .update(rest)
          .eq("id", id)
          .select()
          .single();
        if (error) throw error;
        return data;
      }
      const { data, error } = await supabase
        .from("team_members")
        .insert(payload as TablesInsert<"team_members">)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["team_members"] }),
  });
}

export function useDeleteTeamMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("team_members").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["team_members"] }),
  });
}
