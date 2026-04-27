export const nutritionDatabase = {
  Chicken: { calories: 450, protein: 32, carbs: 18, fat: 14 },
  Seafood: { calories: 380, protein: 28, carbs: 12, fat: 10 },
  Beef: { calories: 520, protein: 35, carbs: 8, fat: 28 },
  Pasta: { calories: 410, protein: 16, carbs: 55, fat: 12 },
  Vegetarian: { calories: 320, protein: 12, carbs: 40, fat: 8 },
  Dessert: { calories: 600, protein: 6, carbs: 70, fat: 28 },
  Breakfast: { calories: 350, protein: 18, carbs: 30, fat: 14 }
};

export function getNutrition(category = "Chicken") {
  return (
    nutritionDatabase[category] || {
      calories: 400,
      protein: 20,
      carbs: 25,
      fat: 10
    }
  );
}