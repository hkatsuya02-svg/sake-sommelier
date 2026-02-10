import { supabase } from "./supabase";
import { mockSakeList } from "@/data/mock-sake";
import { Sake, SakeType, PriceRange } from "@/types/sake";

function rowToSake(row: Record<string, unknown>): Sake {
  return {
    id: row.id as string,
    name: row.name as string,
    name_en: row.name_en as string,
    brewery: row.brewery as string,
    region: row.region as string,
    type: row.type as SakeType,
    price_range: row.price_range as PriceRange,
    description: row.description as string,
    params: {
      aroma: row.aroma as number,
      sweetness: row.sweetness as number,
      body: row.body as number,
      acidity: row.acidity as number,
      sharpness: row.sharpness as number,
    },
    alcohol: row.alcohol as number,
    rice_polishing_rate: row.rice_polishing_rate as number | null,
    image_url: row.image_url as string | null,
    tags: (row.tags as string[]) || [],
    bottleColor: (row.bottle_color as string as Sake["bottleColor"]) || "green",
    labelStyle: (row.label_style as string as Sake["labelStyle"]) || "classic",
  };
}

export async function getAllSake(): Promise<Sake[]> {
  if (!supabase) return mockSakeList;

  const { data, error } = await supabase
    .from("sakes")
    .select("*")
    .order("name");

  if (error) {
    console.error("Error fetching sake:", error);
    return mockSakeList;
  }

  return data.map(rowToSake);
}

export async function getSakeById(id: string): Promise<Sake | null> {
  if (!supabase) return mockSakeList.find((s) => s.id === id) || null;

  const { data, error } = await supabase
    .from("sakes")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching sake:", error);
    return null;
  }

  return rowToSake(data);
}

export async function filterSake(filters: {
  types?: SakeType[];
  priceRanges?: PriceRange[];
  search?: string;
}): Promise<Sake[]> {
  if (!supabase) {
    return mockSakeList.filter((sake) => {
      if (filters.types?.length && !filters.types.includes(sake.type)) return false;
      if (filters.priceRanges?.length && !filters.priceRanges.includes(sake.price_range)) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        return (
          sake.name.toLowerCase().includes(q) ||
          sake.brewery.toLowerCase().includes(q) ||
          sake.region.includes(q) ||
          sake.tags.some((t) => t.includes(q))
        );
      }
      return true;
    });
  }

  let query = supabase.from("sake").select("*");

  if (filters.types?.length) {
    query = query.in("type", filters.types);
  }
  if (filters.priceRanges?.length) {
    query = query.in("price_range", filters.priceRanges);
  }
  if (filters.search) {
    query = query.or(
      `name.ilike.%${filters.search}%,brewery.ilike.%${filters.search}%,region.ilike.%${filters.search}%`
    );
  }

  const { data, error } = await query.order("name");

  if (error) {
    console.error("Error fetching sake:", error);
    return mockSakeList;
  }

  return data.map(rowToSake);
}
