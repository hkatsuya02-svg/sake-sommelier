import { supabase } from "./supabase";
import { mockFoodCategories } from "@/data/mock-food-categories";
import { FoodCategory } from "@/types/sake";

function rowToFoodCategory(row: Record<string, unknown>): FoodCategory {
  return {
    id: row.id as string,
    name: row.name as string,
    name_en: row.name_en as string,
    icon: row.icon as string,
    description: row.description as string,
    ideal_params: {
      aroma: row.aroma as number,
      sweetness: row.sweetness as number,
      body: row.body as number,
      acidity: row.acidity as number,
      sharpness: row.sharpness as number,
    },
  };
}

export async function getAllFoodCategories(): Promise<FoodCategory[]> {
  if (!supabase) return mockFoodCategories;

  const { data, error } = await supabase
    .from("food_categories")
    .select("*")
    .order("name");

  if (error) {
    console.error("Error fetching food categories:", error);
    return mockFoodCategories;
  }

  return data.map(rowToFoodCategory);
}

export async function getFoodCategoryById(id: string): Promise<FoodCategory | null> {
  if (!supabase) return mockFoodCategories.find((c) => c.id === id) || null;

  const { data, error } = await supabase
    .from("food_categories")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching food category:", error);
    return null;
  }

  return rowToFoodCategory(data);
}
