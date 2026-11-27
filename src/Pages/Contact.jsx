import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { FaInstagram, FaTwitter } from 'react-icons/fa6';


function Contact() {

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });


  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Your feedback has been submitted successfully!");
    setFormData({
      name: '',
      email: '',
      message: ''
    });

  };


  return (

    <section className="bg-[#FAF7F2] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[4px] uppercase text-[#A87950] mb-3"> Get In Touch </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#211A16]"> We'd Love To Hear From You </h2>
          <p className="text-gray-500 text-sm mt-4"> Your feedback helps us make every bite better. </p>

        </div>

        {/* Main Grid - Two Columns */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* LEFT SIDE - FEEDBACK FORM */}
          <div className="bg-white p-8 md:p-10 rounded-2xl border border-[#EDE5DB] shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-[#211A16] mb-3">Send Us Feedback</h3>
            <p className="text-sm text-gray-500 mb-8">Have a suggestion or complaint? We'd love to hear from you. </p>

            <form onSubmit={handleSubmit}>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#211A16] mb-2">  Your Name </label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" required
                  className="w-full p-3 rounded-lg border border-[#E5DDD3] outline-none focus:border-[#A87950] text-sm transition" />
              </div>

              <div className="mb-6">

                <label className="block text-sm font-medium text-[#211A16] mb-2">Email Address </label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" required
                  className="w-full p-3 rounded-lg border border-[#E5DDD3] outline-none focus:border-[#A87950] text-sm transition" />
              </div>

              <div className="mb-7">

                <label className="block text-sm font-medium text-[#211A16] mb-2">Your Feedback  </label>
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write your feedback here..." rows="5" required
                  className="w-full p-3 rounded-lg border border-[#E5DDD3] outline-none focus:border-[#A87950] text-sm resize-none transition" />
              </div>

              {/* Submit Button */}

              <button type="submit" className="w-full bg-[#211A16] text-white py-3 rounded-lg font-semibold hover:bg-[#A87950] transition duration-300">Submit Feedback</button>
            </form>
          </div>




          {/* RIGHT SIDE - GOOGLE MAP */}

          <div className="bg-white p-3 rounded-2xl border border-[#EDE5DB] shadow-sm">

            <iframe title="Bun Theory Location " src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.1650671465864!2d77.63967417607998!3d12.897105287411902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1587f38f672d%3A0xb9b37ba3b8dccb5e!2sTHE%20BURGER%20THEORY!5e0!3m2!1sen!2sin!4v1795800794602!5m2!1sen!2sin" width="100%" height="100%" className="rounded-xl" style={{ border: 0 }}
              allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
          </div>

        </div>




        {/* BOTTOM CONTACT INFORMATION */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mt-12 pt-10 border-t border-[#E5DDD3]">


          {/* PHONE */}

          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#EDE2D4] p-4 rounded-full">
              <FaPhoneAlt className="text-[#A87950] text-lg" />
            </div>

            <div>
              <h4 className="font-semibold text-[#211A16]"> Phone </h4>
              <p className="text-sm text-gray-500 mt-1">+91 98765 43210</p>
            </div>
          </div>

          {/* EMAIL */}

          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#EDE2D4] p-4 rounded-full">
              <FaEnvelope className="text-[#A87950] text-lg" />
            </div>
            <div>
              <h4 className="font-semibold text-[#211A16]"> Email</h4>
              <p className="text-sm text-gray-500 mt-1"> hello@buntheory.com </p>
            </div>
          </div>

          {/* LOCATION */}

          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#EDE2D4] p-4 rounded-full">
              <FaMapMarkerAlt className="text-[#A87950] text-lg" />
            </div>
            <div>
              <h4 className="font-semibold text-[#211A16]"> Location </h4>
              <p className="text-sm text-gray-500 mt-1"> Kochi, Kerala</p>
            </div>
          </div>
          {/* Instagram */}

          <a href='https://www.instagram.com/' target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-4 cursor-pointer">
            <div className="flex items-center justify-center gap-4">
              <div className="bg-[#EDE2D4] p-4 rounded-full">
                <FaInstagram className="text-[#A87950] text-lg" />
              </div>
              <div>
                <h4 className="font-semibold text-[#211A16]">Instagram</h4>

              </div>
            </div>

          </a>

          {/* Twitter */}


          <a href='https://x.com/' target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-4 cursor-pointer">
            <div className="flex items-center justify-center gap-4">
              <div className="bg-[#EDE2D4] p-4 rounded-full">
                <FaTwitter className="text-[#A87950] text-lg" />
              </div>
              <div>
                <h4 className="font-semibold text-[#211A16]"> Twitter</h4>
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* Toastify Notification */}

      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="light"
        closeOnClick
        pauseOnHover
      />

    </section>

  );

}


export default Contact;