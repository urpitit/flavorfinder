const toggleFavorite = () => {
  let stored = JSON.parse(localStorage.getItem("favorites")) || [];

  if (isFav) {
    stored = stored.filter(item => item !== recipe.title);
  } else {
    stored.push(recipe.title);
  }

  localStorage.setItem("favorites", JSON.stringify(stored));

 
  window.dispatchEvent(new Event("favoritesUpdated"));

  setIsFav(!isFav);
};