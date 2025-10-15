import { create } from "zustand";

export const useRecipeStore = create((set) => ({
  customRecipes: JSON.parse(localStorage.getItem("recipes")) || [],
  addRecipe: (recipe) =>
    set((state) => {
      const updated = [...state.customRecipes, recipe];
      localStorage.setItem("recipes", JSON.stringify(updated));
      return { customRecipes: updated };
    }),
  deleteRecipe: (id) =>
    set((state) => {
      const updated = state.customRecipes.filter((r) => r.id !== id);
      localStorage.setItem("recipes", JSON.stringify(updated));
      return { customRecipes: updated };
    }),
}));
