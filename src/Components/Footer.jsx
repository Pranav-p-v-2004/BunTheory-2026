import React from 'react'
import { Link } from 'react-router-dom'
import { FiInstagram, FiFacebook, FiTwitter, FiMapPin, FiPhone, FiMail } from 'react-icons/fi'

function Footer() {
    return (
        <>
            <footer className="bg-black text-white">
                <div className="max-w-[1400px] mx-auto px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {/* Brand */}
                        <div>

                            <h2 className="text-3xl font-serif font-bold"> Bun Theory</h2>
                            <p className="text-[10px] tracking-[4px] text-[#A65E32] mt-2"> EST. 1949</p>
                            <p className="text-sm text-gray-400 leading-7 mt-6 max-w-xs">
                                Great burgers aren't just made. They're crafted.Fresh ingredients, bold flavours and unforgettable experiences.</p>

                            {/*  Icons */}

                            <div className="flex gap-5 mt-7 text-xl">

                                <FiInstagram className="hover:text-red-200 cursor-pointer transition" />
                                <FiFacebook className="hover:text-red-200 cursor-pointer transition" />
                                <FiTwitter className="hover:text-red-200 cursor-pointer transition" />

                            </div>

                        </div>

                        {/*  Links */}

                        <div>

                            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>


                            <div className="flex flex-col gap-4 text-sm text-gray-400">
                                <Link to="/" className="hover:text-[#A65E32] transition">Home</Link>
                                <Link to="/menu" className="hover:text-[#A65E32] transition">Menu</Link>
                                <Link to="/about" className="hover:text-[#A65E32] transition">About Us</Link>
                                <Link to="/contact" className="hover:text-[#A65E32] transition">Contact Us</Link>

                            </div>

                        </div>

                        {/* Contact */}

                        <div>

                            <h3 className="text-lg font-semibold mb-6">Get In Touch</h3>

                            <div className="flex flex-col gap-5 text-sm text-gray-400">
                                <div className="flex items-start gap-3">
                                    <FiMapPin className="text-[#A65E32] text-lg mt-1" />
                                    <p>123 Burger Street, Kerala, India</p>

                                </div>

                                <div className="flex items-center gap-3">
                                    <FiPhone className="text-[#A65E32] text-lg" />
                                    <p>+91 98765 43210</p>

                                </div>

                                <div className="flex items-center gap-3">
                                    <FiMail className="text-[#A65E32] text-lg" />
                                    <p>hello@buntheory.com</p>

                                </div>

                            </div>

                        </div>

                        {/* Working Hours */}

                        <div>

                            <h3 className="text-lg font-semibold mb-6">Opening Hours </h3>

                            <div className="flex flex-col gap-4 text-sm text-gray-400">
                                <div className="flex justify-between gap-3">
                                    <span>Monday - Friday</span>
                                    <span>10 AM - 10 PM</span>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span>Saturday</span>
                                    <span>10 AM - 11 PM</span>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span>Sunday</span>
                                    <span>11 AM - 10 PM</span>

                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="border-t border-white mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

                        <p className="text-xs text-gray-400">© 2026 Bun Theory. All rights reserved. </p>
                        <p className="text-xs text-gray-400"> Crafted with passion. Served with perfection.</p>

                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer
