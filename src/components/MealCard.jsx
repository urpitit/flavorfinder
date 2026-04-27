import React from 'react';
import { Link } from 'react-router-dom';
import { useMeals } from '../context/MealContext';
export default function MealCard({meal}){
 const {addToCalendar}=useMeals();
 return <div className='bg-white p-4 rounded-xl shadow'>
 <img src={meal.strMealThumb} className='rounded-lg h-52 w-full object-cover mb-2' />
 <h2 className='font-bold'>{meal.strMeal}</h2>
 <p className='text-sm text-gray-500'>{meal.strCategory}</p>
 <div className='flex gap-2 mt-2'>
 <Link to={`/meal/${meal.idMeal}`} className='bg-blue-500 text-white px-3 py-1 rounded'>Details</Link>
 <button onClick={()=>addToCalendar(meal)} className='bg-green-500 text-white px-3 py-1 rounded'>Add</button>
 <button onClick={()=>addToFavorites(meal)} className='bg-green-500 text-white px-3 py-1 rounded'>Favorites</button>
 </div>
 </div>
}