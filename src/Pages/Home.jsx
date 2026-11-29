import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

function Home() {

    // Popular Burgers

    const burgers = [
        {
            id: 1,
            name: "Classic Cheeseburger",
            description: "A juicy grilled beef patty with melted cheddar and fresh vegetables.",
            price: 199,
            rating: 4.8,
            reviews: 320,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
        },
        {
            id: 2,
            name: "Double Smash Burger",
            description: "Two smashed beef patties, extra cheese and our signature sauce.",
            price: 299,
            rating: 4.9,
            reviews: 540,
            image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=85"
        },
        {
            id: 3,
            name: "Chicken Crispy Burger",
            description: "Crispy fried chicken with fresh lettuce and creamy house sauce.",
            price: 179,
            rating: 4.7,
            reviews: 410,
           image: "https://images.unsplash.com/photo-1761515397046-44035db91504?auto=format&fit=crop&w=900&q=85"


        }
    ];

    // Customer Reviews

    const reviews = [
        {
            id: 1,
            text: "Absolutely loved the burger! Fresh, juicy, and full of amazing flavours."
        },
        {
            id: 2,
            text: "One of the best burgers I've ever tasted. Every bite was delicious!"
        },
        {
            id: 3,
            text: "The burger was perfectly cooked with fresh ingredients. Highly recommended!"
        }
    ];

    // Image Error Handler

    const handleImageError = (e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src =
            "https://placehold.co/900x600/F1EDE7/211A16?text=Bun+Theory";
    };

    return (
        <main className="bg-[#FAF1E8]">

            {/* ================= HERO SECTION ================= */}

            <section className="min-h-[550px] flex items-center px-6 md:px-12 lg:px-16 py-12">

                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center gap-10">

                    {/* Hero Content */}

                    <div className="text-center md:text-left">

                        <div className="flex items-center justify-center md:justify-start gap-5 mb-7">

                            <span className="w-12 h-[1px] bg-[#211A16]"></span>

                            <p className="text-sm md:text-base font-bold tracking-[6px] text-[#211A16]">
                                PREMIUM BURGERS
                            </p>

                            <span className="w-12 h-[1px] bg-[#211A16] md:hidden"></span>

                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight text-[#171411]">

                            Crafted Burgers

                            <br />

                            For <span className="italic">Real Cravings</span>

                        </h1>

                        <p className="text-base md:text-lg text-[#39332D] mt-6 leading-relaxed max-w-lg mx-auto md:mx-0">

                            Juicy patties, fresh ingredients, and bold flavours
                            in every bite.

                        </p>

                        {/* Buttons */}

                        <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-8">

                            <Link
                                to="/menu"
                                className="inline-flex items-center gap-3 bg-[#11100E] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#A87950] transition duration-300"
                            >
                                Order Now
                                <FiArrowRight className="text-lg" />
                            </Link>

                            <Link
                                to="/menu"
                                className="inline-flex items-center border border-[#211A16] text-[#211A16] px-8 py-3.5 rounded-full font-medium hover:bg-[#11100E] hover:text-white transition duration-300"
                            >
                                View Menu
                            </Link>

                        </div>

                    </div>

                    {/* Hero Image */}

                    <div className="relative h-[320px] sm:h-[400px] md:h-[460px]">

                        <img
                           src="https://images.unsplash.com/photo-1678110707289-ab14382a1625?auto=format&fit=crop&w=1200&q=85"
                            alt="Premium handcrafted burger"
                            onError={handleImageError}
                            className="w-full h-full object-cover rounded-3xl hover:scale-[1.02] transition-transform duration-500"
                        />

                    </div>

                </div>

            </section>


            {/* ================= POPULAR BURGERS ================= */}

            <section className="px-5 md:px-12 lg:px-16 py-12">

                <div className="max-w-7xl mx-auto">

                    {/* Section Heading */}

                    <div className="text-center mb-12">

                        <p className="text-sm font-bold tracking-[6px] text-[#211A16] mb-5">

                            OUR POPULAR BURGERS

                        </p>

                        <div className="flex items-center justify-center gap-5">

                            <span className="hidden sm:block w-20 h-[1px] bg-[#211A16]"></span>

                            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#171411]">

                                Top Picks from <span className="italic">Bun Theory</span>

                            </h2>

                            <span className="hidden sm:block w-20 h-[1px] bg-[#211A16]"></span>

                        </div>

                    </div>


                    {/* Burger Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {burgers.map((burger) => (

                            <div
                                key={burger.id}
                                className="bg-[#FFF9F2] rounded-[28px] overflow-hidden border border-[#E9DCCE] shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-500"
                            >

                                {/* Burger Image */}

                                <div className="h-52 md:h-48 lg:h-48 overflow-hidden bg-[#E9DCCE]">

                                    <img
                                        src={burger.image}
                                        alt={burger.name}
                                        onError={handleImageError}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                    />

                                </div>


                                {/* Burger Details */}

                                <div className="p-5">

                                    <h3 className="text-xl md:text-2xl font-serif font-bold text-[#171411]">

                                        {burger.name}

                                    </h3>

                                    {/* Rating and Price */}

                                    <div className="flex items-center justify-between mt-4">

                                        <div className="flex items-center gap-2">

                                            <FaStar className="text-[#E5A51C] text-xl" />

                                            <span className="text-base font-medium text-[#211A16]">

                                                {burger.rating}

                                                <span className="font-normal ml-1">

                                                    ({burger.reviews}+)

                                                </span>

                                            </span>

                                        </div>

                                        <span className="text-xl md:text-2xl font-bold text-[#171411]">

                                            ₹{burger.price}

                                        </span>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>


                    {/* View Menu Button */}

                    <div className="flex justify-center mt-12">

                        <Link
                            to="/menu"
                            className="inline-flex items-center gap-3 bg-[#11100E] text-white px-8 py-3.5 rounded-full hover:bg-[#A87950] transition duration-300"
                        >

                            Find Your Perfect Bite

                            <FiArrowRight />

                        </Link>

                    </div>

                </div>

            </section>


            {/* ================= CUSTOMER REVIEWS ================= */}

            <section className="px-5 md:px-10 py-12">

                <div className="max-w-7xl mx-auto bg-[#F7EDE2] rounded-[35px] px-5 md:px-10 py-10">

                    {/* Heading */}

                    <div className="flex items-center justify-center gap-5 mb-12">

                        <span className="hidden sm:block w-20 h-[1px] bg-[#211A16]"></span>

                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#211A16]">

                            Customer <span className="italic">Reviews</span>

                        </h2>

                        <span className="hidden sm:block w-20 h-[1px] bg-[#211A16]"></span>

                    </div>


                    {/* Review Cards */}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {reviews.map((review) => (

                            <div
                                key={review.id}
                                className="bg-[#FFF9F2] border border-[#E9DCCE] rounded-[25px] p-7 text-center hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
                            >

                                {/* Star Rating */}

                                <div className="flex justify-center gap-1 mb-4">

                                    {[1, 2, 3, 4, 5].map((star) => (

                                        <FaStar
                                            key={star}
                                            className="text-[#E5A51C] text-xl"
                                        />

                                    ))}

                                </div>


                                {/* Review Text */}

                                <p className="text-base text-[#211A16] leading-7">

                                    "{review.text}"

                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

        </main>
    );

}

export default Home;