import React, { useEffect, useState } from 'react';
import { FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { getPurchaseHistoryApi } from '../Service/apiService';

function PurchaseHistory() {

    const [purchases, setPurchases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch purchase history from JSON Server

    const fetchPurchases = async () => {
        try {
            const response = await getPurchaseHistoryApi();
            setPurchases(response.data);
        } catch (error) {
            console.error("Error fetching purchase history:", error);
            setError("Unable to load purchase history.");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchPurchases();
    }, []);
    return (
        <section className="min-h-screen bg-[#F8F7F4] px-5 py-16">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <p className="text-xs tracking-[4px] uppercase text-[#A87950] mb-3"> BUN THEORY / YOUR ORDERS</p>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#211A16]">Purchase History</h1>
                    <p className="text-sm text-stone-500 mt-3"> Keep track of your orders and previous purchases. </p>
                </div>
                {/* Loading */}
                {loading && (
                    <p className="text-center text-stone-500 py-16">Loading your purchases...</p>
                )}

                {/* Error */}
                {!loading && error && (
                    <p className="text-center text-red-600 py-16"> {error}</p>
                )}

                {/* Empty State */}
                {!loading && !error && purchases.length === 0 && (
                    <div className="bg-white border border-[#EAE6E0] rounded-2xl py-24 px-5 flex flex-col items-center text-center">
                        <FiShoppingBag className="text-5xl text-[#A87950] mb-6" />
                        <h2 className="text-2xl font-serif font-bold text-[#211A16]">No purchases yet </h2>
                        <p className="text-sm text-stone-500 mt-3 max-w-sm"> Your purchase history will appear here once you complete your first order.</p>
                        <Link to="/menu" className="mt-7 flex items-center gap-2 bg-[#211A16] text-white px-7 py-3 rounded-full text-sm font-semibold hover:bg-[#A87950] transition-all"> Explore Menu
                            <FiArrowRight />  </Link>
                    </div>

                )}

                {/* Purchase List */}
                {!loading && !error && purchases.length > 0 && (
                    <div className="space-y-5">
                        {purchases.map((purchase) => (
                            <div
                                key={purchase.id}
                                className="bg-white border border-[#EAE6E0] rounded-2xl p-6 md:p-8" >
                                {/* Order Header */}
                                <div className="flex justify-between items-center mb-5">
                                    <div>
                                        <p className="text-xs text-stone-400 uppercase tracking-wider"> Order ID </p>
                                        <h2 className="font-bold text-lg text-[#211A16]">{purchase.id}</h2>
                                    </div>
                                    <span className="text-xs font-semibold bg-green-50 text-green-700 px-4 py-2 rounded-full">
                                        {purchase.status || 'Confirmed'}
                                    </span>
                                </div>

                                {/* Items */}
                                <div className="border-y border-[#F0ECE7] py-5 space-y-4">
                                    {purchase.items?.map((item, index) => (
                                        <div
                                            key={item.id || index}
                                            className="flex justify-between gap-4 text-sm" >
                                            <div>
                                                <p className="font-medium text-[#211A16]">  {item.name} </p>
                                                <p className="text-xs text-stone-400 mt-1">Quantity: {item.quantity} </p>

                                            </div>
                                            <p className="font-semibold text-[#211A16]">
                                                ₹{Number(item.price) * Number(item.quantity)}
                                            </p>
                                        </div>

                                    ))}

                                </div>

                                {/* Order Footer */}

                                <div className="flex justify-between items-center pt-5">
                                    <div>
                                        <p className="text-xs text-stone-400">{purchase.date}</p>
                                        <p className="text-xs text-stone-500 mt-1"> {purchase.paymentMethod} </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-stone-400"> Total Amount </p>
                                        <p className="text-2xl font-bold text-[#211A16]">₹{purchase.total}</p>

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );

}

export default PurchaseHistory;