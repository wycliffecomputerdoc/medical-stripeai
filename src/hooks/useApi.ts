
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

export function useUserData() {
  return useQuery({
    queryKey: ["user-data"],
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("get-user-data", {
        method: "GET",
      });

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
    enabled: !!supabase.auth.getSession(),
  });
}

export async function exportToGoogleSheets(data: any) {
  // This function would be implemented in the future
  // when Google Sheets integration is ready
  console.log("Exporting to Google Sheets:", data);
  return { success: true };
}
