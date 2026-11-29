import React from "react";
import { Link } from "react-router-dom";
import {  FaPlus, FaMinus, FaTrash,FaArrowRight, FaShoppingBag} from "react-icons/fa";
import { useCart } from "../CartContext";

function Cart() {
    const { cartItems, increaseQuantity,decreaseQuantity,removeFromCart,subtotal} = useCart();
    const deliveryFee = cartItems.length > 0 ? 40 : 0;
    const total = subtotal + deliveryFee;

    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
                <div className="mb-10">
                    <p className="text-sm uppercase tracking-[4px] text-[#A87950] font-semibold mb-3">Your Selection </p>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#211A16]">Your Cart </h1>                                        
                  <p className="text-gray-500 mt-3">Review your delicious choices before checkout. </p>

                </div>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-[#EDE5DB]">
                        <FaShoppingBag className="text-5xl text-[#A87950] mx-auto mb-6" />
                        <h2 className="text-2xl font-serif font-bold text-[#211A16]">  Your cart is empty</h2>
                        <p className="text-gray-500 mt-3 mb-7">Looks like you haven't added anything delicious yet.</p>
                        <Link
                            to="/menu"className="inline-flex items-center gap-3 bg-[#211A16] text-white px-8 py-4 rounded-xl hover:bg-[#A87950] transition" >Explore Menu<FaArrowRight />
                            
                       </Link>  
                    </div>

                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Cart Items */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-3xl border border-[#EDE5DB] p-5 md:p-8">
                                <div className="flex items-center justify-between border-b border-[#EDE5DB] pb-5 mb-6">
                                    <h2 className="text-xl font-serif font-bold text-[#211A16]">Cart Items</h2>
                                    <span className="text-sm text-gray-500">
                                        {cartItems.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0
                                        )} items
                                    </span>
                                </div>
                                <div className="space-y-7">
                                    {cartItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex flex-col sm:flex-row gap-5 border-b border-[#EDE5DB] pb-7 last:border-0 last:pb-0">                                   
                                            <div className="w-full sm:w-32 h-32 shrink-0 overflow-hidden rounded-2xl bg-[#F1EDE7]">

                                                <img src={item.image}  alt={item.name} className="w-full h-full object-cover"  />                                         
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="text-lg font-serif font-bold text-[#211A16]"> {item.name}</h3>
                                                    <p className="text-sm text-[#A87950] mt-2">{item.category}</p>
                                                    <p className="text-lg font-semibold text-[#211A16] mt-3"> ₹{item.price}</p>

                                                </div>

                                                <div className="flex items-center gap-4 mt-5">
                                                    <div className="flex items-center gap-5 border border-[#E5DDD3] rounded-xl px-4 py-2">
                                                        <button type="button"  onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity" >                                                                                                                                                                                                         
                                                            <FaMinus className="text-xs hover:text-[#A87950]" />
                                                        </button>
                                                        <span className="font-semibold">
                                                            {item.quantity}
                                                        </span>

                                                        <button  type="button" onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity" >
                                                            <FaPlus className="text-xs hover:text-[#A87950]" />
                                                        </button>

                                                    </div>
                                                    <button type="button" onClick={() => removeFromCart(item.id)} className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700">                                                                                                                                             
                                                        <FaTrash /> Remove</button>
                                                </div>

                                            </div>

                                            <div className="sm:text-right">

                                                <p className="text-lg font-bold text-[#211A16]"> ₹{item.price * item.quantity}  </p>                                                                                            
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <Link
                                to="/menu"  className="inline-flex items-center gap-3 mt-7 text-[#211A16] font-semibold hover:text-[#A87950]" >
                                <FaArrowRight className="rotate-180" />  Continue Shopping </Link>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-3xl border border-[#EDE5DB] p-6 md:p-8 sticky top-28">
                                <h2 className="text-2xl font-serif font-bold text-[#211A16] mb-7">Order Summary</h2>
                                <div className="flex justify-between mb-5 text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-[#211A16]"> ₹{subtotal} </span>
                                </div>
                                <div className="flex justify-between mb-5 text-gray-600">
                                    <span>Delivery Fee</span>
                                    <span className="font-semibold text-[#211A16]"> ₹{deliveryFee}</span>
                                </div>
                                <div className="border-t border-[#EDE5DB] my-6"></div>
                                <div className="flex justify-between mb-8">
                                    <span className="text-lg font-bold text-[#211A16]">Total </span>
                                    <span className="text-2xl font-bold text-[#211A16]">₹{total} </span>
                                        
                                </div>

                                <Link
                                    to="/checkout"  className="w-full flex items-center justify-center gap-3 bg-[#211A16] text-white py-4 rounded-xl font-semibold hover:bg-[#A87950] transition"> Proceed to Checkout
                                    <FaArrowRight /></Link>                              
                                <p className="text-center text-xs text-gray-400 mt-5">Thank you for choosing Bun Theory. </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;