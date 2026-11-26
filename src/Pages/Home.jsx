import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { GiOakLeaf } from 'react-icons/gi'
import { FiAward, FiTruck, FiStar } from 'react-icons/fi'
import { GiChefToque } from 'react-icons/gi'



function Home() {
  return (
    <>

      <section className="bg-stone-100">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[900]">
          {/* Left Content */}
          <div className="flex flex-col justify-center px-8 md:px-16 py-16">
            <p className="text-xl font-semibold tracking-widest text-stone-700 mb-5"> PREMIUM BURGERS </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-stone-950">Crafted Burgers
              <br />
              For <span className="italic font-normal">Real Cravings</span></h1>

            <p className="text-base md:text-lg text-stone-700 mt-5 leading-relaxed max-w-md">Juicy patties, fresh ingredients, and bold flavours in every bite.</p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-4 mt-8">

              <Link to="/menu" className="flex items-center gap-3 bg-stone-950 text-white px-7 py-3 rounded-full hover:bg-white hover:text-stone-600 transition border" > Order Now <FiArrowRight /></Link>

              <Link to="/menu" className="border border-stone-950 text-stone-950 px-7 py-3 rounded-full hover:bg-stone-950 hover:text-white transition">View Menu</Link>
            </div>
          </div>


          {/* Right Burger Image */}

          <div className="relative min-h-[400px] md:min-h-[550px] bg-stone-950 overflow-hidden rounded-tl-[50%_100%]">

            {/* Burger Image */}
            <img src="public/hero1.png" alt="Premium handcrafted burger" className="absolute inset-0 w-full h-full object-cover translate-x-20" />

          </div>

        </div>


        {/* Features Section */}
        <section className="bg-stone-100 px-6 md:px-10 py-8">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {/* Premium Quality */}
            <div className="flex flex-col items-center text-center gap-3 md:border-r border-stone-600"><FiAward className="text-3xl text-stone-950" />
              <h3 className="font-serif text-lg font-medium">Premium Quality</h3>

            </div>

            {/* Fresh Ingredients */}
            <div className="flex flex-col items-center text-center gap-3 md:border-r border-stone-600"><GiOakLeaf className="text-3xl text-stone-950" />  <h3 className="font-serif text-lg font-medium"> Fresh Ingredients</h3>

            </div>

            {/* Fast Delivery */}
            <div className="flex flex-col items-center text-center gap-3 md:border-r border-stone-600"><FiTruck className="text-3xl text-stone-950" /> <h3 className="font-serif text-lg font-medium">
              Fast Delivery </h3>

            </div>

            {/* Chef Special */}
            <div className="flex flex-col items-center text-center gap-3"><GiChefToque className="text-3xl text-stone-950" /> <h3 className="font-serif text-lg font-medium">Chef's Special </h3>

            </div>

          </div>

        </section>

      </section>
    </>
  )
}



export default Home
