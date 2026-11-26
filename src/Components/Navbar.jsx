import React from 'react'
import { FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi'
import { GiHamburger } from 'react-icons/gi'
import { Link, NavLink } from 'react-router-dom'


function Navbar() {
    return (
        <div className="max-w-[1400px] mx-auto px-8 py-5">
            <div className="flex items-center justify-between">
              {/* Logo */}
           <div className="flex items-center gap-3">
             <Link to={'/'}><GiHamburger className="text-5xl text-stone-950" /></Link>
            <div>
              <Link to={'/'}><h1 className="text-2xl font-serif font-bold text-stone-950">Bun Theory</h1></Link>
               <p className="text-[9px] tracking-[4px] text-center text-stone-600"></p>
    </div>
</div>
                {/*  Links */}
                <div className="hidden md:flex items-center gap-10">

                    
                      <NavLink to="/"
                        className={({ isActive }) => `text-sm font-medium pb-1 border-b-2 transition ${isActive  ? 'border-black'  : 'border-transparent hover:text-[#A65E32]' }`} >Home</NavLink>
                            
                      <NavLink  to="/menu"
                        className={({ isActive }) => `text-sm font-medium pb-1 border-b-2 transition ${isActive ? 'border-black'  : 'border-transparent hover:text-[#A65E32]'  }`}>  Menu </NavLink>
                            
                      <NavLink to="/about"        
                        className={({ isActive }) => `text-sm font-medium pb-1 border-b-2 transition ${isActive? 'border-black' : 'border-transparent hover:text-[#A65E32]' }` }>About </NavLink>
                          
                      <NavLink to="/contact"
                       className={({ isActive }) => `text-sm font-medium pb-1 border-b-2 transition ${isActive ? 'border-black': 'border-transparent hover:text-[#A65E32]'}`}>Contact </NavLink>
                    
                </div>
                
                
                {/* Icons */}

                <div className="flex items-center gap-7 text-xl text-[#211A16]">

                    <button className="hover:text-[#A65E32] transition"><FiSearch /></button>
                    <button className="hover:text-[#A65E32] transition"> <FiUser /></button>
                    <button className="relative hover:text-[#A65E32] transition"><FiShoppingCart />
                    <span className="absolute -top-2 -right-3 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center"> 0</span></button>

                </div>
            </div>
         </div>
            
       



    

    )
}

export default Navbar
