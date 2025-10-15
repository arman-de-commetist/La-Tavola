import { useState } from "react";
import { useRecipeStore } from "../store/recipeStore";

export default function AddRecipe() {
  const [form, setForm] = useState({ id: Date.now(), strMeal: "", strMealThumb: "", strInstructions: "" });
  const { addRecipe } = useRecipeStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.strMeal) return alert("Введите название!");
    addRecipe(form);
    alert("Рецепт добавлен!");
    setForm({ id: Date.now(), strMeal: "", strMealThumb: "", strInstructions: "" });
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Добавить рецепт</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Название блюда"
          className="w-full border p-2 rounded"
          value={form.strMeal}
          onChange={(e) => setForm({ ...form, strMeal: e.target.value })}
        />
        <input
          type="text"
          placeholder="Ссылка на изображение"
          className="w-full border p-2 rounded"
          value={form.strMealThumb}
          onChange={(e) => setForm({ ...form, strMealThumb: e.target.value })}
        />
        <textarea
          placeholder="Инструкция приготовления"
          className="w-full border p-2 rounded"
          value={form.strInstructions}
          onChange={(e) => setForm({ ...form, strInstructions: e.target.value })}
        />
        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
          Добавить
        </button>
      </form>
    </div>
  );
}
