import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";

export default function Catalog(){
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setLoading(true);
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then(r=>r.json())
      .then(data => {
        setMeals(data.meals || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("API error:", err);
        setMeals([]);
        setLoading(false);
      });
  },[]);

  return (
    <div className="container">
      <div className="hero">
        <h1>Меню ресторана</h1>
        <p>Вкусные блюда со всего мира — выбирай и пробуй</p>
      </div>

      {loading ? <p style={{textAlign:"center"}}>Загрузка...</p> : (
        <div className="grid">
          {meals.map(m => <RecipeCard key={m.idMeal} recipe={m} />)}
        </div>
      )}
    </div>
  );
}
