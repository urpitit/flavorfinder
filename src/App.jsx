import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MealDetail from './pages/MealDetail';
import CalendarPage from './pages/CalendarPage';
import { MealProvider } from './context/MealContext';


export default function App(){
 return (
  <Router>
   <MealProvider>
    <div className='min-h-screen bg-gray-50'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/meal/:id' element={<MealDetail />} />
        <Route path='/calendar' element={<CalendarPage />} />
       
      </Routes>
    </div>
   </MealProvider>
  </Router>
 )
}
