import React from 'react'

function About() {
  return (
    <>
               <section className="bg-[#FAF7F2] py-20 px-6">

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Burger Image */}

                <div className="overflow-hidden rounded-2xl">

                    <img  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"alt="Delicious Bun Theory Burger" className="w-full h-[400px] object-cover hover:scale-105 transition duration-500" />

                </div>

                {/* Story Content */}

                <div>

                    <p className="text-xs tracking-[4px] uppercase text-[#A87950] mb-4"> Our Story</p>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#211A16] mb-6">A Story Made With Love & Flavour </h2>
            
                    <p className="text-gray-600 text-sm leading-8 mb-5">At Bun Theory, we believe a great burger is more than just food. It's an experience made with passion,
                        fresh ingredients, and a love for unforgettable flavours.</p>
                     <p className="text-gray-600 text-sm leading-8 mb-7"> What started as a simple love for creating delicious burgers has grown into a place where every bite brings
                         happiness. From our soft buns to our juicy patties, every detail is crafted to make your moments special. </p>

                    <span className="text-[#A87950] font-serif italic text-lg"> Made Fresh. Served With Love.</span>

                </div>
            </div>
        </section>
       
    </>
  )
}

export default About
