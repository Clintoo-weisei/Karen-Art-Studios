import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface SiteSettings {
  sticky_header: boolean;
  facebook_url: string;
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  linkedin_url: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
}

const DEFAULTS: SiteSettings = {
  sticky_header: true,
  facebook_url: "",
  instagram_url: "",
  tiktok_url: "",
  youtube_url: "",
  linkedin_url: "",
  contact_email: "info@karenmixedarts.com",
  contact_phone: "+254 700 123 456",
  contact_address: "Karen, Nairobi, Kenya",
};

export function useSiteSettings() {
  const { data } = useQuery({
    queryKey: ["site_settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", 1)
        .maybeSingle();
      if (error) return DEFAULTS;
      return { ...DEFAULTS, ...(data ?? {}) } as SiteSettings;
    },
    staleTime: 30_000,
  });
  return data ?? DEFAULTS;
}