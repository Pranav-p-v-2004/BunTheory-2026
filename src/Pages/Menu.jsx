import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaArrowRight, FaSearch, FaShoppingBag, FaChevronLeft, FaChevronRight, } from "react-icons/fa";
import { getAllProductsApi } from "../Service/apiService";

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  // Reference for scrolling to products
  const productSectionRef = useRef(null);

  // Categories
  const categories = ["All", "Classic", "Chicken", "Beef", "Veg"];

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllProductsApi();

        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Unable to load burgers. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Reset pagination when category or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm]);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      (product.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const endIndex = Math.min(
    startIndex + productsPerPage,
    filteredProducts.length
  );

  // Get products for current page
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  // Change page
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    // Scroll to product section
    setTimeout(() => {
      productSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  return (
    <>
      <section className="min-h-screen bg-[#FAF7F2]">

        {/* HERO SECTION */}
        <div className="px-6 md:px-12 pt-20 pb-12 text-center">
          <p className="text-[#A87950] text-xs md:text-sm tracking-[5px] font-semibold mb-4">THE BUN THEORY MENU</p>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#211A16]">Discover Our Burgers </h1>
          <p className="text-gray-500 max-w-xl mx-auto mt-5 leading-7">
            Crafted with passion, made with fresh ingredients
            and served with flavours worth remembering.
          </p>
          <div className="w-16 h-[2px] bg-[#A87950] mx-auto mt-8"></div>
        </div>


        {/* CATEGORY FILTER */}
        <div className="px-5 mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button key={category} onClick={() => setSelectedCategory(category)}

                className={`px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${selectedCategory === category
                  ? "bg-[#211A16] text-white shadow-lg"
                  : "bg-white text-[#211A16] border border-[#E9E1D7] hover:bg-[#A87950] hover:text-white hover:border-[#A87950]"
                  }`}
              >
                {category}
              </button>

            ))}
          </div>
        </div>

        {/* SEARCH AND PRODUCT COUNT */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-5">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search your favourite burger..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-[#E9E1D7] rounded-full py-4 pl-12 pr-5 outline-none focus:border-[#A87950] transition" />
            </div>

            {/* Product Count */}
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-[#211A16]">{filteredProducts.length > 0 ? startIndex + 1 : 0}{" - "}{endIndex} </span>
              {" "}of{" "}
              <span className="font-bold text-[#211A16]"> {filteredProducts.length}</span>
              {" "}burgers
            </p>
          </div>
        </div>

        {/* PRODUCT SECTION */}
        <div ref={productSectionRef} className="max-w-7xl mx-auto px-6 md:px-12 pb-24 scroll-mt-10" >
          {/* Loading */}
          {loading && (
            <div className="text-center py-20">
              <div className="w-10 h-10 border-4 border-[#A87950] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-5 text-gray-500">Preparing your burgers... </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="text-center py-20">
              <p className="text-red-500">{error} </p>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <FaShoppingBag className="text-5xl text-[#A87950] mx-auto mb-5" />
              <h2 className="text-2xl font-serif font-bold text-[#211A16]"> No Burgers Found </h2>
              <p className="text-gray-500 mt-3">Try searching with another burger name. </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="mt-6 bg-[#211A16] text-white px-7 py-3 rounded-full hover:bg-[#A87950] transition">View All Burgers </button>
            </div>
          )}
          {/* Burger Cards */}
          {!loading && !error && filteredProducts.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
                {currentProducts.map((burger) => (
                  <div
                    key={burger.id} className="group bg-white rounded-2xl overflow-hidden border border-[#EDE5DB] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500" >

                    {/* Image */}
                    <div className="relative h-60 overflow-hidden bg-[#F1EAE0]">
                      <img src={burger.image} alt={burger.name || "Bun Theory Burger"} loading="lazy" onError={(e) => {
                        e.currentTarget.onerror = null; e.currentTarget.src =
                          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80";
                      }}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                      {/* Category Badge */}
                      <span className="absolute top-4 left-4 bg-[#FAF7F2] text-[#211A16] text-xs font-semibold px-4 py-2 rounded-full"> {burger.category} </span>
                    </div>

                    {/* Product Details */}
                    <div className="p-5">
                      <h2 className="text-xl font-serif font-bold text-[#211A16] group-hover:text-[#A87950] transition-colors">{burger.name}  </h2>
                      <p className="text-gray-500 text-sm mt-3 leading-6 line-clamp-2">{burger.description} </p>
                      {/* Rating */}
                      <div className="flex items-center gap-2 mt-4">
                        <FaStar className="text-yellow-500" />
                        <span className="font-semibold text-[#211A16]">  {burger.rating} </span>
                        <span className="text-gray-400 text-xs">({burger.reviews}+ reviews)</span>
                      </div>
                      {/* Price and Details */}
                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#F0EAE2]">
                        <span className="text-2xl font-bold text-[#211A16]">  ₹{burger.price}</span>

                        <Link
                          to={`/product/${burger.id}`}
                          className="flex items-center gap-2 text-sm font-semibold text-[#A87950] hover:text-[#211A16] transition-colors" > View Details
                          <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex flex-col items-center mt-16 gap-5">
                  {/* Page Information */}
                  <p className="text-sm text-gray-500">Page{" "}
                    <span className="font-bold text-[#211A16]"> {currentPage}</span>
                    {" "}of{" "}
                    <span className="font-bold text-[#211A16]">{totalPages}</span>
                  </p>

                  {/* Pagination Buttons */}
                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}
                      className="w-11 h-11 flex items-center justify-center rounded-full border border-[#E9E1D7] bg-white text-[#211A16] hover:bg-[#211A16] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
                      aria-label="Previous page"
                    >
                      <FaChevronLeft className="text-sm" /> </button>
                    {/* Page Numbers */}
                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((page) => (

                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`w-11 h-11 rounded-full font-semibold text-sm transition-all duration-300 ${currentPage === page
                          ? "bg-[#211A16] text-white shadow-lg"
                          : "bg-white text-[#211A16] border border-[#E9E1D7] hover:bg-[#A87950] hover:text-white hover:border-[#A87950]"
                          }`}>
                        {page}
                      </button>
                    ))}

                    {/* Next Button */}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="w-11 h-11 flex items-center justify-center rounded-full border border-[#E9E1D7] bg-white text-[#211A16] hover:bg-[#211A16] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
                      aria-label="Next page" >
                      <FaChevronRight className="text-sm" /></button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Menu;