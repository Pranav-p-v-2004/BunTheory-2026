import React from 'react';
import { FiShoppingCart, FiClipboard } from 'react-icons/fi';
import { GiHamburger } from 'react-icons/gi';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../CartContext';

function Navbar() {

    const { cartCount } = useCart();

    const navLinkStyle = ({ isActive }) =>
        `text-sm font-medium pb-1 border-b-2 transition-all duration-300 ${
            isActive
                ? 'border-black text-black'
                : 'border-transparent text-stone-600 hover:text-[#A65E32] hover:border-[#A65E32]'
        }`;

    return (

        <nav className="w-full bg-white border-b border-stone-100">
            <div className="max-w-[1400px] mx-auto px-8 py-5">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <Link to="/">
                            <GiHamburger className="text-5xl text-stone-950" />
                        </Link>
                        <div>
                            <Link to="/">
                                <h1 className="text-2xl font-serif font-bold text-stone-950"> Bun Theory  </h1>
                               
                            </Link>
                            <p className="text-[9px] tracking-[4px] text-center text-stone-600"> EST. 1949 </p>                                                       
                        </div>
                    </div>

                    {/* Navigation Links */}

                    <div className="hidden md:flex items-center gap-10">
                        <NavLink to="/" className={navLinkStyle}> Home </NavLink>                                           
                        <NavLink to="/menu" className={navLinkStyle}>Menu </NavLink>                                               
                        <NavLink to="/about" className={navLinkStyle}> About</NavLink>
                        <NavLink to="/contact" className={navLinkStyle}>Contact </NavLink>                                          
                    </div>


                    {/* Cart & Purchase History */}

                    <div className="flex items-center gap-6">

                        {/* Cart */}

                        <Link to="/cart" className="group flex items-center gap-2 text-[#211A16] hover:text-[#A87950] transition-all duration-300" >                        
                          <FiShoppingCart className="text-2xl group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-sm font-semibold tracking-wide"> Cart</span>                                                 
                            <span className="w-6 h-6 rounded-full bg-[#211A16] text-white text-xs font-semibold flex items-center justify-center group-hover:bg-[#A87950] transition-colors duration-300">
                                {cartCount}
                            </span>
                        </Link>

                        {/* Purchase History */}

                        <Link to="/purchase-history"  className="group flex items-center gap-2 text-[#211A16] hover:text-[#A87950] transition-all duration-300">
                            <FiClipboard className="text-xl group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-sm font-semibold tracking-wide"> Purchase History </span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>

    );

}

export default Navbar;