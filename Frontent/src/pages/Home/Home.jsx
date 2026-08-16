import React from 'react'
import Hero from '../../features/home/components/Hero'
import FeaturesSection from '../../features/home/components/FeaturesSection'
import Showcase from '../../features/home/components/Showcase'
import HowItWorks from '../../features/home/components/HowItWorks'
import Testimonials from '../../features/home/components/Testimonials'
import PricingPreview from '../../features/home/components/PricingPreview'
import Navbar from '../../components/common/NavBar/NavBar'
const Home = () => {
  console.log("hello")
  return (
    <div >
     
      <Hero />
      <FeaturesSection />
      <Showcase />
      <HowItWorks/>
      <Testimonials />
      <PricingPreview />
    </div>
  )
}

export default Home
