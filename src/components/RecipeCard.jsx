import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  
  const img = recipe.strMealThumb || recipe.image || "";
  const title = recipe.strMeal || recipe.title || "Без названия";

  return (
    <div className="card">
      <div className="thumb">
        <img src={img} alt={title} onError={(e)=>{ e.target.src = 'https://via.placeholder.com/800x600?text=No+Image'; }} />
      </div>
      <div className="body">
        <h3>{title}</h3>
        <p className="meta">{recipe.strCategory ? `${recipe.strCategory} • ${recipe.strArea || ''}` : ''}</p>
        <div className="actions">
          <Link className="btn primary" to={`/details/${recipe.idMeal || recipe.id}`}>Подробнее</Link>
          <a className="btn ghost" href="#" onClick={(e)=>e.preventDefault()}>В избранное</a>
        </div>
      </div>
    </div>
  );
}
