import React from 'react'
import Navbar from '../components/common/NavBar/NavBar'

const DashboardLayout = ({children}) => {
  return (
    <div>
      <Navbar />
      {children}
      <Footer />
    </div>
  )
}

export default DashboardLayout
