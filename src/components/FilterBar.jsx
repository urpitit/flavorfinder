import React from 'react';
export default function FilterBar({setQuery}){
 const diets=['Chicken','Seafood','Vegetarian','Beef','Pasta'];
 return <div className='flex gap-2 flex-wrap mb-4'>
 {diets.map(item=><button key={item} onClick={()=>setQuery(item)} className='px-3 py-1 bg-orange-200 rounded-full'>{item}</button>)}
 </div>
}