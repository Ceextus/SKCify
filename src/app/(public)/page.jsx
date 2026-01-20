import Hero from '@/components/home/Hero'
import MenuSection from '@/components/home/MenuSection'
import Stats from '@/components/home/Stats'
import Testimonials from '@/components/home/Testimonials'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Newsletter from '@/components/home/Newsletter'
import LocationMap from '@/components/home/LocationMap'
import React from 'react'

const page = () => {
  return (
    <div>
      <Hero />
      <WhyChooseUs />
      <MenuSection />
      <Stats />
      <div className="bg-base text-text-base text-center p-10 space-y-4">
        <div className="w-[80%] mx-auto">
          <h1 className="text-4xl py-6">
            Start The Adventure Today And Become a Franchisee
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo
            eveniet porro corporis, consequuntur provident praesentium fuga
            magnam blanditiis iusto eos est, vel deleniti repudiandae impedit.
            Illum nobis pariatur dicta rem ullam necessitatibus!l Lorem ipsum
            dolor sit amet consectetur adipisicing elit. Atque sit corrupti
            perferendis. Lorem, ipsum dolor sit amet consectetur adipisicing
            elit. Corrupti excepturi recusandae, architecto at temporibus
            assumenda pariatur velit id! Modi, vero inventore.
          </p>

          <button
            className="px-8 py-3 bg-text-base text-bg-base rounded-full font-medium transition-all duration-300 hover:bg-text-muted hover:scale-105 hover:shadow-lg active:scale-95 mt-4"
            
          >
            Become a Franchisee
          </button>
        </div>
      </div>
      <Testimonials />
      <Newsletter />
      <LocationMap />
    </div>
  );
}

export default page
