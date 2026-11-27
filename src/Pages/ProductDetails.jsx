import React from 'react'
import { Link } from "react-router-dom";
import {FaStar,FaShoppingCart,FaMinus,FaPlus,FaChevronRight,FaLeaf} from "react-icons/fa";
import {GiMeat,GiCheeseWedge} from "react-icons/gi";
import { useState } from 'react';


function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  return (


    <div className="min-h-screen bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Breadcrumb */}

        <div className="flex items-center gap-4 mb-12">
          <Link to="/menu" className="text-lg text-gray-600 hover:text-[#A87950] transition" > Menu</Link>
            <FaChevronRight className="text-sm text-gray-400" />
             <span className="text-lg font-medium text-[#211A16]"> Classic Cheeseburger </span>
            
     </div>
        
        {/* Product Details Grid */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Product Image */}
          <div className="overflow-hidden rounded-[30px]">
            <img src="/burger1.png"alt="Classic Cheeseburger" className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover hover:scale-105 transition-transform duration-500"/>

          </div>

          {/* Right - Product Information */}

          <div className="flex flex-col">

            {/* Product Name */}

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#211A16] mb-6">Classic Cheeseburger</h1>

            {/* Rating */}

            <div className="flex items-center gap-3 mb-7"><FaStar className="text-[#A87950] text-2xl" /><span className="text-xl font-semibold text-[#211A16]">4.8</span>
              <span className="text-gray-500 text-lg"> (320+ reviews)</span>
            </div>

            {/* Description */}

            <p className="text-gray-600 text-base md:text-lg leading-8 mb-8"> A juicy grilled beef patty with melted cheddar cheese,  fresh lettuce, tomato, onions and our signature sauce.</p>

            {/* Price */}

            <h2 className="text-4xl md:text-5xl font-bold text-[#211A16] mb-9">  ₹199</h2>

            {/* Quantity and Add to Cart */}

            <div className="flex flex-col sm:flex-row gap-5 mb-16">

              {/* Quantity Selector */}

              <div className="flex items-center justify-between gap-8 border border-[#E5DDD3] rounded-2xl px-6 py-4">

                <button type="button"  onClick={() => setQuantity(prev => Math.max(1, prev - 1))} className="text-[#211A16] hover:text-[#A87950] transition" aria-label="Decrease quantity">
                  <FaMinus /> </button>
                <span className="text-2xl font-semibold text-[#211A16]">{quantity} </span>


                <button type="button" onClick={() => setQuantity(prev => prev + 1)}  className="text-[#211A16] hover:text-[#A87950] transition" aria-label="Increase quantity" >
                 <FaPlus /> </button>
                  
              </div>

              {/* Add to Cart Button */}

              <button  type="button"  className="flex-1 flex items-center justify-center gap-4 bg-[#211A16] text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-[#A87950] transition duration-300" >
                <FaShoppingCart className="text-xl" /> Add to Cart </button>                         
            </div>

            {/* Ingredients */}

            <div className="grid grid-cols-3 gap-3 border-t border-[#E5DDD3] pt-8">
              <div className="flex items-center gap-2">
                <GiMeat className="text-2xl text-[#A87950] shrink-0" /><span className="text-xs sm:text-sm text-[#211A16]">Beef Patty</span>
              </div>

              <div className="flex items-center gap-2">
                <GiCheeseWedge className="text-2xl text-[#A87950] shrink-0" /> <span className="text-xs sm:text-sm text-[#211A16]">Cheddar Cheese </span>
              </div>

              <div className="flex items-center gap-2">
                <FaLeaf className="text-2xl text-[#A87950] shrink-0" /> <span className="text-xs sm:text-sm text-[#211A16]"> Fresh Veggies</span>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
