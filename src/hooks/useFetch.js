import { useEffect, useState } from 'react';
export default function useFetch(url){
 const [data,setData]=useState(null);
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState('');
 useEffect(()=>{
  if(!url) return;
  setLoading(true);
  fetch(url)
   .then(r=>r.json())
   .then(setData)
   .catch(()=>setError('Failed to load'))
   .finally(()=>setLoading(false));
 },[url]);
 return {data,loading,error};
}