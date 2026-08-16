import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from "react-router-dom";
import Navbar from '../components/common/NavBar/NavBar';

const MainLayout = () => {
  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />
      <main className='bg-black'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
