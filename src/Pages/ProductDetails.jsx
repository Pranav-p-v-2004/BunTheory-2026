import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { FaStar, FaShoppingCart, FaMinus, FaPlus, FaChevronRight, FaLeaf } from "react-icons/fa";
import { GiMeat, GiCheeseWedge } from "react-icons/gi";
import { getSingleProductApi } from "../Service/apiService";
import { useCart } from "../CartContext";


function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Scroll to top when Product Details opens
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [id]);

    // Fetch Product Details
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);
                const response = await getSingleProductApi(id);
                setProduct(response.data);
            } catch (error) {
                console.error("Error fetching product:", error);
                setError("Unable to load product details.");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
        setQuantity(1);

    }, [id]);


    // Increase Quantity

    const increaseQuantity = () => {
        setQuantity(prev => prev + 1);
    };


    // Decrease Quantity

    const decreaseQuantity = () => {
        setQuantity(prev => Math.max(1, prev - 1));
    };


    // Add Product to Cart

    const handleAddToCart = () => {
        if (!product) return;
        addToCart(product, quantity);
        navigate("/cart");
    };


    // Handle Broken Image

    const handleImageError = (e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src =
            "https://placehold.co/800x600/F1EDE7/211A16?text=Burger+Image";
    };


    // Loading State

    if (loading) {
        return (
            <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
                <p className="text-xl text-[#A87950]"> Loading product...</p>
            </div>
        );
    }

    // Error State

    if (error || !product) {
        return (
            <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center justify-center px-5">
                <h2 className="text-3xl font-serif font-bold text-[#211A16]">Product Not Found</h2>
                <p className="text-gray-500 mt-4 text-center">{error || "This product does not exist."} </p>
                <Link to="/menu" className="mt-7 bg-[#211A16] text-white px-8 py-3 rounded-full hover:bg-[#A87950] transition"  > Back to Menu </Link>
            </div>
        );
    }


    return (

        <div className="min-h-screen bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* Breadcrumb */}
                <div className="flex items-center gap-4 mb-12 flex-wrap">
                    <Link
                        to="/menu" className="text-lg text-gray-600 hover:text-[#A87950] transition" >Menu</Link>
                    <FaChevronRight className="text-sm text-gray-400" />

                    <span className="text-lg font-medium text-[#211A16]">{product.name} </span>
                </div>


                {/* Product Details Grid */}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left - Product Image */}

                    <div className="overflow-hidden rounded-[30px] bg-[#F1EDE7]">
                        <img src={product.image} alt={product.name} onError={handleImageError}
                            className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover hover:scale-105 transition-transform duration-500" />
                    </div>


                    {/* Right - Product Information */}
                    <div className="flex flex-col">

                        {/* Product Name */}
                        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#211A16] mb-6"> {product.name} </h1>

                        {/* Category */}

                        <p className="text-sm uppercase tracking-[3px] text-[#A87950] font-semibold mb-5">  {product.category} </p>

                        {/* Rating */}

                        <div className="flex items-center gap-3 mb-7">
                            <FaStar className="text-[#A87950] text-2xl" />
                            <span className="text-xl font-semibold text-[#211A16]"> {product.rating}
                            </span>
                            <span className="text-gray-500 text-lg">({product.reviews}+ reviews) </span>
                        </div>


                        {/* Description */}

                        <p className="text-gray-600 text-base md:text-lg leading-8 mb-8"> {product.description} </p>

                        {/* Price */}

                        <h2 className="text-4xl md:text-5xl font-bold text-[#211A16] mb-9"> ₹{product.price}   </h2>

                        {/* Quantity and Add to Cart */}

                        <div className="flex flex-col sm:flex-row gap-5 mb-16">

                            {/* Quantity Selector */}

                            <div className="flex items-center justify-between gap-8 border border-[#E5DDD3] rounded-2xl px-6 py-4">

                                <button type="button" onClick={decreaseQuantity} className="text-[#211A16] hover:text-[#A87950] transition" aria-label="Decrease quantity"> <FaMinus /> </button>
                                <span className="text-2xl font-semibold text-[#211A16]"> {quantity}</span>
                                <button type="button" onClick={increaseQuantity} className="text-[#211A16] hover:text-[#A87950] transition" aria-label="Increase quantity" >  <FaPlus /></button>
                            </div>


                            {/* Add to Cart Button */}

                            <button type="button" onClick={handleAddToCart}
                                className="flex-1 flex items-center justify-center gap-4 bg-[#211A16] text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-[#A87950] transition duration-300 hover:-translate-y-1"
                            > <FaShoppingCart className="text-xl" /> Add to Cart   </button>
                        </div>
                        \
                        {/* Ingredients */}

                        <div className="grid grid-cols-3 gap-3 border-t border-[#E5DDD3] pt-8">

                            {/* Beef Patty */}
                            <div className="flex items-center gap-2">
                                <GiMeat className="text-2xl text-[#A87950] shrink-0" />
                                <span className="text-xs sm:text-sm text-[#211A16]"> Beef Patty </span>
                            </div>

                            {/* Cheddar Cheese */}
                            <div className="flex items-center gap-2">
                                <GiCheeseWedge className="text-2xl text-[#A87950] shrink-0" />
                                <span className="text-xs sm:text-sm text-[#211A16]">  Cheddar Cheese

                                </span>

                            </div>

                            {/* Fresh Veggies */}
                            <div className="flex items-center gap-2">
                                <FaLeaf className="text-2xl text-[#A87950] shrink-0" />
                                <span className="text-xs sm:text-sm text-[#211A16]"> Fresh Veggies  </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );

}

export default ProductDetails;