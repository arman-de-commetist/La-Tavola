import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Details(){
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  useEffect(()=>{
    if(!id) return;
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(r=>r.json())
      .then(d => setMeal(d.meals ? d.meals[0] : null))
      .catch(console.error);
  },[id]);

  if(!meal) return <div className="container"><p>Рецепт не найден или загружается...</p></div>;

  return (
    <div className="container">
      <div className="details">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h2 style={{color:"#ff6b3d"}}>{meal.strMeal}</h2>
        <p style={{color:"#ccc"}}><strong>Категория:</strong> {meal.strCategory} • {meal.strArea}</p>
        <p style={{lineHeight:1.6, color:"#ddd"}}>{meal.strInstructions}</p>
      </div>
    </div>
  );
}
