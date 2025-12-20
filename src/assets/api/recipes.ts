import type { RecipeResponse } from "../types/recipe";

export const fetchRecipes = async (): Promise<RecipeResponse> => {
  const response = await fetch('https://dummyjson.com/recipes');

  if (!response.ok) {
    throw new Error('failed to fetch recipes');
  }

  return await response.json();

};