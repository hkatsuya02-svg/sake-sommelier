import { NextRequest, NextResponse } from "next/server";
import { getAllSake } from "@/lib/sake";
import { getAllFoodCategories } from "@/lib/food";
import { getPairingResults, guessCategoryFromText, getDishPairingResults, getIdealSakeDescription, deriveIdealParams, guessDishFromText } from "@/lib/pairing";
import { getDishById, getCategoryLarge, getCategoryMedium } from "@/data/dishes";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const dishId = searchParams.get("dish");
  const categoryId = searchParams.get("category");
  const query = searchParams.get("q");
  const limit = parseInt(searchParams.get("limit") || "5", 10);

  const sakeList = await getAllSake();

  // New: dish-based pairing
  if (dishId) {
    const dish = getDishById(dishId);
    if (!dish) {
      return NextResponse.json({ error: "Dish not found" }, { status: 404 });
    }

    const results = getDishPairingResults(sakeList, dish, limit);
    const idealDescription = getIdealSakeDescription(dish);
    const idealParams = deriveIdealParams(dish);
    const categoryLarge = getCategoryLarge(dish.categoryLarge);
    const categoryMedium = getCategoryMedium(dish.categoryMedium);

    return NextResponse.json({
      mode: "dish",
      dish,
      categoryLarge,
      categoryMedium,
      idealDescription,
      idealParams,
      results,
    });
  }

  // Text query → try dish match first, then category fallback
  if (query) {
    const dish = guessDishFromText(query);
    if (dish) {
      const results = getDishPairingResults(sakeList, dish, limit);
      const idealDescription = getIdealSakeDescription(dish);
      const idealParams = deriveIdealParams(dish);
      const categoryLarge = getCategoryLarge(dish.categoryLarge);
      const categoryMedium = getCategoryMedium(dish.categoryMedium);

      return NextResponse.json({
        mode: "dish",
        dish,
        categoryLarge,
        categoryMedium,
        idealDescription,
        idealParams,
        results,
        guessed: true,
      });
    }

    // Fallback to category
    const category = guessCategoryFromText(query);
    if (category) {
      const categories = await getAllFoodCategories();
      const cat = categories.find((c) => c.id === category.id);
      if (cat) {
        const results = getPairingResults(sakeList, cat, undefined, limit);
        return NextResponse.json({ mode: "category", category: cat, results, guessed: true });
      }
    }

    return NextResponse.json({ error: "No match found", guessed: true }, { status: 404 });
  }

  // Legacy: category-based pairing
  if (categoryId) {
    const categories = await getAllFoodCategories();
    const category = categories.find((c) => c.id === categoryId);
    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }
    const results = getPairingResults(sakeList, category, undefined, limit);
    return NextResponse.json({ mode: "category", category, results });
  }

  return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
}
