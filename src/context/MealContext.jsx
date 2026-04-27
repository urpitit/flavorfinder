import React, { createContext, useContext, useState } from 'react';
const MealContext = createContext();
export const useMeals = () => useContext(MealContext);

export function MealProvider({children}){
 const [calendar,setCalendar]=useState([]);
 const addToCalendar=(meal)=>setCalendar(prev=>[...prev,meal]);
 const moveMeal=(from,to)=>{
  const copy=[...calendar];
  const item=copy.splice(from,1)[0];
  copy.splice(to,0,item);
  setCalendar(copy);
 };
 return <MealContext.Provider value={{calendar,addToCalendar,moveMeal}}>{children}</MealContext.Provider>
}