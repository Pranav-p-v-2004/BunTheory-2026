import React from "react";
import { FaCreditCard, FaMoneyBillWave } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";

function PaymentMethods({ paymentMethod, setPaymentMethod }) {

    return (

        <div>

            {/* Payment Heading */}

            <div className="mb-9">

                <h2 className="text-2xl font-serif font-bold text-[#211A16]">
                    Payment Method
                </h2>

                <p className="text-sm text-gray-400 mt-2">
                    Choose your preferred payment option.
                </p>

            </div>


            {/* UPI */}

            <label
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition mb-4 ${
                    paymentMethod === "UPI"
                        ? "border-[#211A16] bg-[#FAF7F2]"
                        : "border-[#EDE5DB] hover:border-[#A87950]"
                }`}
            >

                <input
                    type="radio"
                    name="payment"
                    value="UPI"
                    checked={paymentMethod === "UPI"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 accent-[#211A16]"
                />

                <SiGooglepay className="text-3xl text-[#4285F4]" />

                <div>

                    <p className="font-semibold text-[#211A16]">
                        UPI
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                        GPay, PhonePe, Paytm
                    </p>

                </div>

            </label>


            {/* Credit / Debit Card */}

            <label
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition mb-4 ${
                    paymentMethod === "Credit / Debit Card"
                        ? "border-[#211A16] bg-[#FAF7F2]"
                        : "border-[#EDE5DB] hover:border-[#A87950]"
                }`}
            >

                <input
                    type="radio"
                    name="payment"
                    value="Credit / Debit Card"
                    checked={paymentMethod === "Credit / Debit Card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 accent-[#211A16]"
                />

                <FaCreditCard className="text-2xl text-gray-600" />

                <div>

                    <p className="font-semibold text-[#211A16]">
                        Credit / Debit Card
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                        Visa, Mastercard and more
                    </p>

                </div>

            </label>


            {/* Cash on Delivery */}

            <label
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${
                    paymentMethod === "Cash on Delivery"
                        ? "border-[#211A16] bg-[#FAF7F2]"
                        : "border-[#EDE5DB] hover:border-[#A87950]"
                }`}
            >

                <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 accent-[#211A16]"
                />

                <FaMoneyBillWave className="text-2xl text-green-600" />

                <div>

                    <p className="font-semibold text-[#211A16]">
                        Cash on Delivery
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                        Pay when your order arrives
                    </p>

                </div>

            </label>

        </div>

    );

}

export default PaymentMethods;