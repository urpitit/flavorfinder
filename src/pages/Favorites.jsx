import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";

// IMPORTANT: use the SAME recipe data you used in Home
import recipes from "./data"; // or wherever your recipes array is

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];

    // Filter only favorited recipes
    const favRecipes = recipes.filter(recipe =>
      stored.includes(recipe.title)
    );

    setFavorites(favRecipes);
  }, []);

  return (
    <div className="page">
      <h2>❤️ My Favorites</h2>

      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="grid">
          {favorites.map((recipe, index) => (
            <RecipeCard key={index} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}