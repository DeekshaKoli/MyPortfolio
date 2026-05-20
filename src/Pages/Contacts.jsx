import React from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'

const Contact = () => {
  return (
    <section className="bg-gray-100 py-20 px-6">

      <div className="max-w-6xl mx-auto">

  
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Contact Me
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Feel free to reach out for collaborations or just a friendly hello 👋
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          
          <div className="bg-white p-10 rounded-3xl shadow-lg">

            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Get In Touch
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="bg-black text-white p-4 rounded-full">
                  <FaEnvelope />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">Email</h3>
                  <p className="text-gray-500">
                    deekshakoli52@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-black text-white p-4 rounded-full">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">Phone</h3>
                  <p className="text-gray-500">
                    +91 6260843566
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-black text-white p-4 rounded-full">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">Location</h3>
                  <p className="text-gray-500">
                    Bhopal, Madhya Pradesh, India
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="bg-white p-10 rounded-3xl shadow-lg">

            <form className="space-y-6">

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact