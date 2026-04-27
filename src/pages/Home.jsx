import React,{useRef,useState,useEffect} from 'react';
import useFetch from '../hooks/useFetch';
import MealCard from '../components/MealCard';
import FilterBar from '../components/FilterBar';


export default function Home(){
 const [query,setQuery]=useState('Chicken');
 const inputRef=useRef();
 const {data,loading,error}=useFetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
 useEffect(()=>inputRef.current?.focus(),[]);
 const meals=data?.meals||[];
 return <div className='p-6'>
 <input ref={inputRef} value={query} onChange={e=>setQuery(e.target.value)} className='border p-3 rounded-xl w-full mb-4' />
 <FilterBar setQuery={setQuery} />
 {loading && <p>Loading...</p>}
 {error && <p>{error}</p>}
 <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
 {meals.map(meal=><MealCard key={meal.idMeal} meal={meal} />)}
 
 </div>
 </div>


}