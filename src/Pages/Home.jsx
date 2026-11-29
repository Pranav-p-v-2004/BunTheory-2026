import React from 'react';
import { Link } from 'react-router-dom';

import { FiArrowRight, FiAward, FiTruck } from 'react-icons/fi';
import { GiOakLeaf, GiChefToque } from 'react-icons/gi';
import { FaArrowRight, FaStar } from 'react-icons/fa';

function Home() {

    const reviews = [

        "Absolutely loved the burger! Fresh, juicy, and full of amazing flavours.",
        "One of the best burgers I've ever tasted. Every bite was delicious!",
        "The burger was perfectly cooked with fresh ingredients. Highly recommended!",
        "Amazing taste and great quality. Definitely coming back for more!",
        "Soft buns, juicy patty, and delicious sauce. Simply perfect!",
        "A wonderful burger experience. Everything tasted fresh and delicious!"

    ];

    // Popular Burger Details

    const burgers = [

        {
            id: 1,
            name: "Classic Cheeseburger",
            description: "A juicy grilled beef patty with melted cheddar and fresh vegetables.",
            price: 199,
            rating: 4.8,
            reviews: 320,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
        },

        {
            id: 2,
            name: "Double Smash Burger",
            description: "Two smashed beef patties, extra cheese and our signature sauce.",
            price: 299,
            rating: 4.9,
            reviews: 540,
            image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80"
        },

        {
            id: 3,
            name: "Chicken Crispy Burger",
            description: "Crispy fried chicken with fresh lettuce and a creamy house sauce.",
            price: 179,
            rating: 4.7,
            reviews: 410,
           image: "https://jordan-bruno.github.io/brunos-burgers/images/chicken_burger.png"
        }

    ];


    // Image Error Handler

    const handleImageError = (e) => {

        e.currentTarget.onerror = null;

        e.currentTarget.src =
            "https://placehold.co/900x600/F1EDE7/211A16?text=Image+Not+Available";

    };


    return (

        <>
            {/* HERO SECTION */}
            <section className="bg-stone-100">
                <div className="grid grid-cols-1 md:grid-cols-2 min-h-[620px]">
                    {/* Left Content */}
                    <div className="flex flex-col justify-center px-8 md:px-16 py-14">
                        <p className="text-xl font-semibold tracking-widest text-stone-700 mb-5">PREMIUM BURGERS </p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-stone-950">Crafted Burgers <br />
                         For <span className="italic font-normal">Real Cravings</span></h1>
                             <p className="text-base md:text-lg text-stone-700 mt-5 leading-relaxed max-w-md">Juicy patties, fresh ingredients, and bold flavours in every bite.</p>

                        {/* Buttons */}

                        <div className="flex flex-wrap gap-4 mt-8">
                            <Link
                                to="/menu"
                                className="flex items-center gap-3 bg-stone-950 text-white px-7 py-3 rounded-full hover:bg-white hover:text-stone-600 transition border border-stone-950">                       
                                Order Now <FiArrowRight /> </Link>                     
                            <Link
                                to="/menu"
                                className="border border-stone-950 text-stone-950 px-7 py-3 rounded-full hover:bg-stone-950 hover:text-white transition" > View Menu</Link>
                        </div>
                    </div>


                    {/* Right Hero Image */}
                    <div className="relative min-h-[350px] md:min-h-[480px] bg-stone-950 overflow-hidden rounded-tl-[35%_70%]">
                        <img
                            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85"
                            alt="Premium handcrafted burger"
                            onError={handleImageError}
                            className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>

                {/* FEATURES SECTION */}
                <section className="bg-stone-100 px-6 md:px-10 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {/* Premium Quality */}
                        <div className="flex flex-col items-center text-center gap-3 md:border-r border-stone-600">
                            <FiAward className="text-3xl text-stone-950" />
                            <h3 className="font-serif text-lg font-medium"> Premium Quality</h3></div>
                        {/* Fresh Ingredients */}
                        <div className="flex flex-col items-center text-center gap-3 md:border-r border-stone-600">
                            <GiOakLeaf className="text-3xl text-stone-950" />
                            <h3 className="font-serif text-lg font-medium"> Fresh Ingredients </h3>
                             </div>  


                        {/* Fast Delivery */}

                        <div className="flex flex-col items-center text-center gap-3 md:border-r border-stone-600">
                            <FiTruck className="text-3xl text-stone-950" />
                            <h3 className="font-serif text-lg font-medium">Fast Delivery</h3>
                        </div>


                        {/* Chef Special */}

                        <div className="flex flex-col items-center text-center gap-3">
                            <GiChefToque className="text-3xl text-stone-950" />
                            <h3 className="font-serif text-lg font-medium"> Chef's Special</h3>
                           
                       </div>
                    </div>
                </section>
            </section>

            {/* POPULAR BURGERS SECTION */}
            <section className="bg-[#11100E] px-5 py-16 md:px-12 lg:px-16">

                {/* Heading */}
                <div className="text-center mb-14">
                    <p className="text-[#E5A51C] uppercase tracking-[6px] text-sm font-semibold mb-4"> Our Popular Burgers </p>                                       
                   <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#F8EBDD]"> Top Picks from <span className="text-[#E5A51C]">Bun Theory</span> </h2>
                    <p className="text-gray-400 mt-4 text-lg"> Most loved burgers by our customers </p>
                </div>

                {/* Burger Cards */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-7xl mx-auto">
                    {burgers.map((burger) => (
                        <div
                            key={burger.id}
                            className="bg-[#F8EBDD] rounded-[28px] overflow-hidden border border-[#D6C5A9] shadow-xl hover:-translate-y-3 transition-all duration-500 ease-in-out">

                            {/* Burger Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={burger.image}
                                    alt={burger.name}
                                    onError={handleImageError}
                                    className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
                                />

                            </div>

                            {/* Burger Information */}
                            <div className="p-6">
                                <h3 className="text-2xl font-serif font-bold text-[#171411]"> {burger.name} </h3>
                                <p className="text-gray-600 mt-2"> {burger.description} </p>
                                {/* Rating and Price */}

                                <div className="flex items-center justify-between mt-7">
                                    <span className="inline-flex items-center gap-1 text-lg font-bold text-black">
                                        <FaStar className="text-yellow-500" /> {burger.rating} <span className="font-normal"> ({burger.reviews}+)</span>  </span>
                                   <span className="text-2xl font-bold text-black"> ₹{burger.price}</span>
                                    
                                  </div>
                            </div>
                        </div>
                    ))}

                </div>

                {/* View Menu Button */}

                <div className="flex justify-center mt-12">

                    <Link
                        to="/menu"
                        className="inline-flex items-center gap-2 text-black text-xl border p-3 rounded-full bg-white hover:bg-black hover:text-white transition duration-300" >
                        Find Your Perfect Bite <FaArrowRight /></Link>             
                </div>

            </section>

            {/* CUSTOMER REVIEWS */}

            <section className="bg-[#FAF7F2] py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#211A16] text-center mb-12"> Customer Reviews </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-2xl border border-[#EDE5DB] hover:-translate-y-2 hover:shadow-lg transition-all duration-300"  >
                          
                                {/* Star Rating */}

                                <div className="flex items-center gap-1 mb-4">

                                    {[1, 2, 3, 4, 5].map((star) => (

                                        <FaStar
                                            key={star}
                                            className="text-yellow-500"
                                        />

                                    ))}

                                </div>


                                <p className="text-sm text-gray-600 leading-7">

                                    "{review}"
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>

    );

}


export default Home;