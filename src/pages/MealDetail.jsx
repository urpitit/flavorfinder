import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
export default function MealDetail(){
 const {id}=useParams();
 const {data}=useFetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
 const meal=data?.meals?.[0];
 if(!meal) return <p className='p-6'>Loading...</p>;
 return <div className='p-6'>
 <img src={meal.strMealThumb} className='rounded-xl mb-4 max-w-lg'/>
 <h1 className='text-3xl font-bold'>{meal.strMeal}</h1>
 <p>Calories: 450 kcal | Protein: 28g | Carbs: 35g</p>
 <p className='mt-4'>{meal.strInstructions}</p>
 </div>
}