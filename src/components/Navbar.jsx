import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
 return (
 <nav className='bg-orange-500 text-white p-4 flex justify-between'>
  <h1 className='font-bold text-xl'>FlavorFinder</h1>
  <div className='flex gap-4'>
   <Link to='/'>Home</Link>
   <Link to='/calendar'>Planner</Link>
 <Link to ='Favorites'> Favorites</Link>
  </div>
 </nav>
 )
}