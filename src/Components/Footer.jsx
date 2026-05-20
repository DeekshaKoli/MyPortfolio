import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
   
    <footer className="bg-black text-white mt-20">
      
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">Deeksha Koli</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Web Developer | React Developer | UI Designer
          </p>
        </div>

        <ul className="flex gap-6 text-sm font-medium">
         <Link to="/"> <li className="hover:text-gray-400 cursor-pointer">Home</li> </Link>
          <Link to="/about"><li className="hover:text-gray-400 cursor-pointer">About</li></Link>
         <Link to="/projects"> <li className="hover:text-gray-400 cursor-pointer">Projects</li></Link>
         <Link to="/contacts"> <li className="hover:text-gray-400 cursor-pointer">Contact</li></Link>
        </ul>

       
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © 2026 Deeksha Koli. All Rights Reserved.
      </div>

    </footer>
     </>
  )
}

export default Footer