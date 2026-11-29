import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import { savePurchaseApi } from "../Service/apiService";
import { FaCheck, FaArrowLeft, FaMapMarkerAlt, FaCreditCard, FaSpinner, FaShoppingBag, FaLock, FaMoneyBillWave } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";
import EmptyCart from "./EmptyCart";


function Checkout() {

  const { cartItems, subtotal, clearCart } = useCart();
  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orderTotal, setOrderTotal] = useState(0);

  // Customer details
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: ""
  });


  // Handle form inputs
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setLoading(true);
    // Prepare order data for backend
    const orderData = {

      customer: {
        fullName: formData.fullName.trim(),
        phone: formData.phone,
        address: formData.address.trim()
      },

      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: Number(item.price),
        quantity: item.quantity
      })),

      paymentMethod: paymentMethod,
      subtotal: subtotal,
      deliveryFee: deliveryFee,
      total: total,
      status: "Confirmed",
      orderDate: new Date().toISOString()
    };

    try {

      // Send order directly to JSON Server
      const response = await savePurchaseApi(orderData);
      console.log("Order saved successfully:", response);
      // Get backend-generated order ID
      const generatedOrderId = response?.id ?? response?.data?.id;
      if (generatedOrderId === undefined || generatedOrderId === null) {
        throw new Error("Order was saved, but the backend did not return an order ID.");
      }
      // Store order details for confirmation screen
      setOrderId(generatedOrderId);
      setOrderTotal(total);
      // Clear cart after successful backend response
      clearCart();
      // Display success screen
      setOrderSuccess(true);

    } catch (error) {
      console.error("Order Error:", error);
      alert("Unable to place your order. Please try again.");
    } finally {
      setLoading(false);
    }

  };


  if (orderSuccess) {
    return (
      <div className="min-h-[80vh] bg-[#FAF7F2] flex items-center justify-center px-5 py-16">
        <div className="max-w-md w-full bg-white rounded-3xl p-10 text-center border border-[#EDE5DB] shadow-sm">
          {/* Success Animation */}
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-7 animate-bounce">
            <FaCheck className="text-5xl text-green-600" />
          </div>

          <p className="text-xs tracking-[4px] text-[#A87950] font-semibold mb-3"> BUN THEORY</p>
          <h1 className="text-4xl font-serif font-bold text-[#211A16] mb-4"> Order Confirmed!</h1>
          <p className="text-gray-500 leading-7 mb-7">  Thank you for choosing Bun Theory.Your delicious burgers are being prepared. </p>

          {/* Order Information */}
          <div className="bg-[#FAF7F2] rounded-2xl p-5 mb-8">
            <p className="text-sm text-gray-500 mb-2"> Order ID </p>
            <h3 className="text-lg font-bold text-[#211A16] mb-4"> #{orderId} </h3>
            <p className="text-sm text-gray-500 mb-2"> Total Amount </p>
            <h2 className="text-3xl font-bold text-[#211A16]">  ₹{orderTotal}</h2>
            <p className="text-xs text-gray-400 mt-3">Payment: {paymentMethod}</p>
          </div>

          {/* Back to Home */}
          <Link to="/" className="w-full bg-[#211A16] text-white py-4 rounded-xl flex items-center justify-center gap-3 font-semibold hover:bg-[#A87950] transition"> Back to Home</Link>

        </div>
      </div>
    );

  }

  if (cartItems.length === 0) {
    return <EmptyCart />;

  }

  // =====================================
  // MAIN CHECKOUT PAGE
  // =====================================

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12 px-5">
      <div className="max-w-[1200px] mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#A87950] mb-5 transition"> <FaArrowLeft /> Back to Cart  </Link>
          <p className="text-xs tracking-[4px] text-[#A87950] font-semibold mb-3">BUN THEORY </p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#211A16]"> Checkout</h1>
          <p className="text-gray-500 mt-3">Just a few details before your delicious order arrives. </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

            {/* DELIVERY DETAILS */}
            <div className="bg-white rounded-3xl p-7 md:p-9 border border-[#EDE5DB] shadow-sm">
              <div className="flex items-center gap-4 mb-9">
                <div className="w-12 h-12 rounded-full bg-[#FAF7F2] flex items-center justify-center">
                  <FaMapMarkerAlt className="text-xl text-[#A87950]" />
                </div>
                <div>
                  <h2 className="text-2xl font-serif font-bold text-[#211A16]">  Delivery Details </h2>
                  <p className="text-sm text-gray-400 mt-1">Where should we deliver your order?</p>
                </div>
              </div>

              {/* Full Name */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#211A16] mb-2"> Full Name</label>

                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" required
                  className="w-full border border-[#E5DED5] rounded-xl px-4 py-4 bg-[#FEFDFC] outline-none focus:border-[#A87950] focus:ring-2 focus:ring-[#A87950]/10 transition" />
              </div>

              {/* Phone Number */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#211A16] mb-2"> Phone Number </label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter 10-digit phone number" pattern="[0-9]{10}" maxLength="10" required
                  className="w-full border border-[#E5DED5] rounded-xl px-4 py-4 bg-[#FEFDFC] outline-none focus:border-[#A87950] focus:ring-2 focus:ring-[#A87950]/10 transition" />
              </div>

              {/* Delivery Address */}
              <div className="mb-7">
                <label className="block text-sm font-semibold text-[#211A16] mb-2">Delivery Address</label>
                <textarea
                  name="address" value={formData.address} onChange={handleChange} placeholder="House name, street, city, state..." rows="4" required
                  className="w-full border border-[#E5DED5] rounded-xl px-4 py-4 bg-[#FEFDFC] outline-none focus:border-[#A87950] focus:ring-2 focus:ring-[#A87950]/10 transition resize-none" />
              </div>
            </div>

            {/* PAYMENT AND ORDER SUMMARY */}

            <div className="bg-white rounded-3xl p-7 md:p-9 border border-[#EDE5DB] shadow-sm">
              {/* Payment Heading */}
              <div className="mb-9">
                <h2 className="text-2xl font-serif font-bold text-[#211A16]">Payment Method </h2>
                <p className="text-sm text-gray-400 mt-2">Choose your preferred payment option. </p>
              </div>
              {/* UPI */}

              <label
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition mb-4 ${paymentMethod === "UPI"
                  ? "border-[#211A16] bg-[#FAF7F2]" : "border-[#EDE5DB] hover:border-[#A87950]"}`} >

                <input type="radio" name="payment" value="UPI" checked={paymentMethod === "UPI"} onChange={(e) => setPaymentMethod(e.target.value)} className="w-5 h-5 accent-[#211A16]" />

                <SiGooglepay className="text-3xl text-[#4285F4]" />
                <div>
                  <p className="font-semibold text-[#211A16]"> UPI  </p>
                  <p className="text-xs text-gray-500 mt-1">GPay, PhonePe, Paytm </p>
                </div>
              </label>

              {/* Credit / Debit Card */}

              <label
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition mb-4 ${paymentMethod === "Credit / Debit Card"
                  ? "border-[#211A16] bg-[#FAF7F2]"
                  : "border-[#EDE5DB] hover:border-[#A87950]"
                  }`}
              >

                <input type="radio" name="payment" value="Credit / Debit Card" checked={paymentMethod === "Credit / Debit Card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-5 h-5 accent-[#211A16]" />
                <FaCreditCard className="text-2xl text-gray-600" />
                <div>
                  <p className="font-semibold text-[#211A16]">Credit / Debit Card </p>
                  <p className="text-xs text-gray-500 mt-1">Visa, Mastercard and more  </p>
                </div>
              </label>

              {/* Cash on Delivery */}

              <label
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${paymentMethod === "Cash on Delivery"
                  ? "border-[#211A16] bg-[#FAF7F2]"
                  : "border-[#EDE5DB] hover:border-[#A87950]"
                  }`}  >


                <input type="radio" name="payment" value="Cash on Delivery" checked={paymentMethod === "Cash on Delivery"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-5 h-5 accent-[#211A16]" />
                <span className="text-2xl"><FaMoneyBillWave className="text-2xl text-green-600" /></span>
                <div>
                  <p className="font-semibold text-[#211A16]">   Cash on Delivery </p>
                  <p className="text-xs text-gray-500 mt-1">Pay when your order arrives  </p>
                </div>
              </label>



              {/* ORDER SUMMARY */}

              <div className="border-t border-[#EDE5DB] mt-9 pt-7">
                <div className="flex items-center gap-3 mb-6">
                  <FaShoppingBag className="text-[#A87950] text-lg" />
                  <h3 className="text-xl font-serif font-bold text-[#211A16]"> Order Summary   </h3>
                </div>

                {/* Cart Items */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id} className="flex items-center justify-between gap-4">

                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                        <div>

                          <p className="text-sm font-semibold text-[#211A16]"> {item.name}  </p>
                          <p className="text-xs text-gray-400 mt-1"> Qty: {item.quantity} </p>
                        </div>
                      </div>

                      <p className="font-semibold text-sm text-[#211A16]">₹{Number(item.price) * item.quantity}</p>
                    </div>
                  ))}
                </div>

                {/* Price Details */}
                <div className="space-y-4 text-sm border-t border-[#EDE5DB] pt-5">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>   <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Delivery Fee</span> <span>₹{deliveryFee}</span>
                  </div>

                  <div className="flex justify-between border-t border-[#EDE5DB] pt-5 text-lg font-bold text-[#211A16]">
                    <span>Total Amount</span>  <span>₹{total}</span>
                  </div>
                </div>
              </div>

              {/* PLACE ORDER BUTTON */}
              <button type="submit" disabled={loading}
                className="w-full mt-8 bg-[#211A16] text-white py-4 px-6 rounded-xl flex items-center justify-center gap-4 font-semibold text-lg hover:bg-[#A87950] transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" /> Processing Order...
                  </>
                ) : (
                  <>
                    Place Order
                    <span>₹{total}</span>
                  </>
                )}
              </button>

              {/* Security Message */}

              <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-400"> <FaLock />
                <span> Your order details are submitted securely.</span>
              </div>
            </div>
          </div>
        </form>


        {/* Footer Message */}

        <div className="text-center mt-12">
          <p className="text-sm text-gray-400"> Thank you for choosing <span className="font-semibold text-[#211A16]">{" "}Bun Theory.</span> </p>

        </div>
      </div>
    </div>
  );

}

export default Checkout;