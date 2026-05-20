import React from 'react'
import mypic from '../assets/d1.jpeg'
import CV from '../assets/DeekshaCV.jpeg'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <section className="bg-gray-100 py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            About Me
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Turning ideas into interactive digital experiences.
          </p>
        </div>

        {/* Main Section */}
        <div className="flex flex-col md:flex-row items-center gap-12">
o 

          {/* Image */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={mypic}
              alt="profile"
              className="w-80 h-80 object-cover rounded-3xl shadow-xl"
            />
          </div>

          {/* Content */}
          <div className="md:w-1/2">

            <h2 className="text-3xl font-bold text-gray-800">
              Hi, I'm Deeksha Koli
            </h2>

            <p className="mt-5 text-gray-600 leading-7">
              I’m a passionate Frontend Web Developer who enjoys building
              modern, responsive and user-friendly websites using React and
              Tailwind CSS.
            </p>

            <p className="mt-4 text-gray-600 leading-7">
              My journey in web development started with curiosity about how
              websites work. Over time, I learned HTML, CSS, JavaScript and
              React, and now I love creating clean and interactive web
              experiences.
            </p>

            <p className="mt-4 text-gray-600 leading-7">
              Currently, I’m improving my React skills and exploring full-stack
              development to build complete web applications.
            </p>

            <div className="mt-8 flex gap-4">
              <a href={CV} download>
               <button className="border-2 border-black px-7 py-3 rounded-2xl hover:bg-black hover:text-white transition duration-300">
                 Download CV
               </button>
               </a>
              <Link to="/contacts"> <button className="border border-black px-6 py-3 rounded-xl hover:bg-black hover:text-white transition">
                Contact Me
              </button> </Link> 
            </div>

          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            My Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Tailwind CSS",
              "Git & GitHub"
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md text-center text-lg font-semibold hover:scale-105 transition duration-300"
              >
                {skill}
              </div>
            ))}

          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h1 className="text-4xl font-bold text-black">10+</h1>
            <p className="text-gray-600 mt-2">Projects Completed</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h1 className="text-4xl font-bold text-black">1+</h1>
            <p className="text-gray-600 mt-2">Years Learning Experience</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h1 className="text-4xl font-bold text-black">100%</h1>
            <p className="text-gray-600 mt-2">Passion For Coding</p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default About