import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaArrowRight } from "react-icons/fa";

function EmptyCart() {

    return (

        <div className="min-h-[75vh] bg-[#FAF7F2] flex items-center justify-center px-5 py-16">
            <div className="max-w-md w-full text-center">
                <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm border border-[#EDE5DB]">
                    <FaShoppingBag className="text-5xl text-[#A87950]" />
                </div>
                <p className="text-xs tracking-[5px] text-[#A87950] font-semibold mb-4"> BUN THEORY</p>
                <h1 className="text-4xl font-serif font-bold text-[#211A16] mb-4">Your Cart is Empty </h1>
                <p className="text-gray-500 leading-7 mb-9">
                    Looks like you haven't added anything to your cart yet.
                    Explore our delicious burgers and find your favourite!
                </p>

                <Link to="/menu" className="inline-flex items-center justify-center gap-3 bg-[#211A16] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#A87950] transition duration-300" >
                   Explore Menu <FaArrowRight /></Link>
            </div>
        </div>
    );

}

export default EmptyCart;