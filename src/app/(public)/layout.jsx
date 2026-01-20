import React from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const layout = ({ children }) => {
  return (
    <div>
        <Navbar />
      {children}
      <Footer />    
    </div>
  )
}

export default layout
