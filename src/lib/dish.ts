import { supabase } from "./supabase";
import {
  categoriesLarge as mockCategoriesLarge,
  categoriesMedium as mockCategoriesMedium,
  dishes as mockDishes,
  getDishById as getMockDishById,
  getMediumCategoriesByLarge as getMockMediumByLarge,
  getDishesByMedium as getMockDishesByMedium,
  getCategoryLarge as getMockCategoryLarge,
  getCategoryMedium as getMockCategoryMedium,
} from "@/data/dishes";
import { CategoryLarge, CategoryMedium, DishProfile } from "@/types/dish";

function rowToCategoryLarge(row: Record<string, unknown>, mediumCatIds: string[]): CategoryLarge {
  return {
    id: row.id as string,
    name: row.name as string,
    icon: row.icon as string,
    gradient: (row.gradient as string) || "",
    imageUrl: row.image_url as string | undefined,
    mediumCategories: mediumCatIds,
  };
}

function rowToCategoryMedium(row: Record<string, unknown>): CategoryMedium {
  return {
    id: row.id as string,
    name: row.name as string,
    parentId: row.parent_id as string,
  };
}

function rowToDish(row: Record<string, unknown>): DishProfile {
  return {
    id: row.id as string,
    name: row.name as string,
    categoryLarge: row.category_large as string,
    categoryMedium: row.category_medium as string,
    taste: {
      umami: row.umami as number,
      fattiness: row.fattiness as number,
      saltiness: row.saltiness as number,
      sweetness: row.sweetness as number,
      sourness: row.sourness as number,
      spiciness: row.spiciness as number,
      bitterness: row.bitterness as number,
    },
    texture: row.texture as DishProfile["texture"],
    servingTemperature: row.serving_temperature as DishProfile["servingTemperature"],
    cookingMethod: row.cooking_method as DishProfile["cookingMethod"],
    flavorDescription: row.flavor_description as string,
    imageUrl: row.image_url as string | undefined,
  };
}

export async function getAllCategoriesLarge(): Promise<CategoryLarge[]> {
  if (!supabase) return mockCategoriesLarge;

  const [largeRes, mediumRes] = await Promise.all([
    supabase.from("categories_large").select("*").order("sort_order"),
    supabase.from("categories_medium").select("id, parent_id").order("sort_order"),
  ]);

  if (largeRes.error || mediumRes.error) {
    console.error("Error fetching categories:", largeRes.error, mediumRes.error);
    return mockCategoriesLarge;
  }

  const mediumByParent = new Map<string, string[]>();
  for (const m of mediumRes.data) {
    const list = mediumByParent.get(m.parent_id) || [];
    list.push(m.id);
    mediumByParent.set(m.parent_id, list);
  }

  return largeRes.data.map((row) => rowToCategoryLarge(row, mediumByParent.get(row.id) || []));
}

export async function getCategoryLargeById(id: string): Promise<CategoryLarge | undefined> {
  if (!supabase) return getMockCategoryLarge(id);

  const [largeRes, mediumRes] = await Promise.all([
    supabase.from("categories_large").select("*").eq("id", id).single(),
    supabase.from("categories_medium").select("id").eq("parent_id", id).order("sort_order"),
  ]);

  if (largeRes.error) {
    console.error("Error fetching category large:", largeRes.error);
    return getMockCategoryLarge(id);
  }

  const mediumIds = mediumRes.data?.map((m: { id: string }) => m.id) || [];
  return rowToCategoryLarge(largeRes.data, mediumIds);
}

export async function getCategoryMediumById(id: string): Promise<CategoryMedium | undefined> {
  if (!supabase) return getMockCategoryMedium(id);

  const { data, error } = await supabase
    .from("categories_medium")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching category medium:", error);
    return getMockCategoryMedium(id);
  }

  return rowToCategoryMedium(data);
}

export async function getMediumCategoriesByLarge(largeId: string): Promise<CategoryMedium[]> {
  if (!supabase) return getMockMediumByLarge(largeId);

  const { data, error } = await supabase
    .from("categories_medium")
    .select("*")
    .eq("parent_id", largeId)
    .order("sort_order");

  if (error) {
    console.error("Error fetching medium categories:", error);
    return getMockMediumByLarge(largeId);
  }

  return data.map(rowToCategoryMedium);
}

export async function getDishesByMedium(mediumId: string): Promise<DishProfile[]> {
  if (!supabase) return getMockDishesByMedium(mediumId);

  const { data, error } = await supabase
    .from("dishes")
    .select("*")
    .eq("category_medium", mediumId);

  if (error) {
    console.error("Error fetching dishes:", error);
    return getMockDishesByMedium(mediumId);
  }

  return data.map(rowToDish);
}

export async function getDishById(id: string): Promise<DishProfile | undefined> {
  if (!supabase) return getMockDishById(id);

  const { data, error } = await supabase
    .from("dishes")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching dish:", error);
    return getMockDishById(id);
  }

  return rowToDish(data);
}

export async function getAllDishes(): Promise<DishProfile[]> {
  if (!supabase) return mockDishes;

  const { data, error } = await supabase
    .from("dishes")
    .select("*");

  if (error) {
    console.error("Error fetching all dishes:", error);
    return mockDishes;
  }

  return data.map(rowToDish);
}
