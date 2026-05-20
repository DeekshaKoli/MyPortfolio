import React from 'react'
import mypic from '../assets/d1.jpeg'
import { FaCode, FaLaptopCode, FaPalette } from 'react-icons/fa'
import CV from '../assets/DeekshaCV.jpeg'
import { Link } from 'react-router-dom'

const Home = () => {

  const cards = [
    {
      icon: <FaCode />,
      title: "Clean Code",
      desc: "Writing clean, scalable and maintainable code for modern websites."
    },

    {
      icon: <FaLaptopCode />,
      title: "Responsive Design",
      desc: "Creating responsive websites that work perfectly on all devices."
    },

    {
      icon: <FaPalette />,
      title: "Creative UI",
      desc: "Designing modern and attractive user interfaces with Tailwind CSS."
    }
  ]

  return (
    <>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 pt-20 gap-10 min-h-screen">

        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left">

          <p className="text-lg text-gray-500 mb-3 animate-bounce">
            👋 Welcome To My Portfolio
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight">
            Hi, I'm
            <span className="text-black block mt-2">
              Deeksha Koli
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8">
            A passionate Frontend Web Developer who loves building modern,
            responsive and user-friendly websites using React & Tailwind CSS.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4 justify-center md:justify-start">

           <Link to="/projects">
  <button className="bg-black text-white px-7 py-3 rounded-2xl hover:scale-105 hover:bg-gray-800 transition duration-300 shadow-lg">
    View Projects
  </button>
</Link>

            <a href={CV} download>
  <button className="border-2 border-black px-7 py-3 rounded-2xl hover:bg-black hover:text-white transition duration-300">
    Download CV
  </button>
</a>

          </div>

        </div>

        <div className="md:w-1/2 flex justify-center">

          <div className="relative">

          
            <div className="absolute inset-0 bg-black blur-3xl opacity-20 rounded-full"></div>

            <img
              src={mypic}
              alt="profile"
              className="relative w-80 h-80 md:w-96 md:h-96 object-cover rounded-full border-8 border-white shadow-2xl hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 text-center">

        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          What I Do
        </h2>

        <p className="mt-5 text-gray-500 max-w-3xl mx-auto text-lg leading-8">
          I'm not just a developer; I'm a digital dreamweaver.
          Crafting immersive online experiences is not just a job
          but my passion.
        </p>

      </section>
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {cards.map((card, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-4 hover:shadow-2xl transition duration-500 animate-[fadeIn_1s_ease-in-out]"
              style={{
                animationDelay: `${index * 0.3}s`
              }}
            >

              <div className="text-5xl text-black mb-6 flex justify-center">
                {card.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {card.title}
              </h3>

              <p className="text-gray-500 leading-7">
                {card.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Extra Stats Section */}
      <section className="bg-white text-black py-20">

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center px-6">

          <div className="hover:scale-105 transition duration-300">
            <h1 className="text-5xl font-bold">10+</h1>
            <p className="mt-3 text-black">Projects Completed</p>
          </div>

          <div className="hover:scale-105 transition duration-300">
            <h1 className="text-5xl font-bold">1+</h1>
            <p className="mt-3 text-black">Years Learning</p>
          </div>

          <div className="hover:scale-105 transition duration-300">
            <h1 className="text-5xl font-bold">100%</h1>
            <p className="mt-3 text-black">Passion & Creativity</p>
          </div>

        </div>

      </section>

    </>
  )
}

export default Home