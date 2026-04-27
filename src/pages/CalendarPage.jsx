import React,{useMemo,useState} from 'react';
import { useMeals } from '../context/MealContext';
export default function CalendarPage(){
 const {calendar,moveMeal}=useMeals();
 const total=useMemo(()=>calendar.length,[calendar]);
 const [dragIndex,setDragIndex]=useState(null);
 return <div className='p-6'>
 <h1 className='text-3xl font-bold'>Meal Planner</h1>
 <p>Total Meals: {total}</p>
 {calendar.map((meal,index)=><div key={index} draggable onDragStart={()=>setDragIndex(index)} onDragOver={(e)=>e.preventDefault()} onDrop={()=>moveMeal(dragIndex,index)} className='border p-3 rounded-xl my-2 bg-white cursor-move'>{meal.strMeal}</div>)}
 </div>
}