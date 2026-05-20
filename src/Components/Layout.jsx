import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import logo from '../assets/mylogo.jpeg'

const Layout = () => {
  return (
    <>  
    <header className='flex justify-around border rounded-2xl m-6 bg-black text-white shadow-md'>
    <span>
     <img src={logo} alt="Logo" className='w-14 h-14 rounded-full'/>
    </span>

      <ul className="flex gap-8 text-lg font-medium">
        <li><Link to="/" className='hover:text-yellow-400 transition duration-300'>Home</Link></li>
        <li><Link to="/about" className='hover:text-yellow-400 transition duration-300'>About</Link></li>
        <li><Link to="/projects" className='hover:text-yellow-400 transition duration-300'>Projects</Link></li>
        <li><Link to="/contacts" className='hover:text-yellow-400 transition duration-300'>Contact</Link></li>
      </ul>
    </header>

<Outlet/>

    {/* <footer>
      This is footer
    </footer> */}
 </>
    
  )
}

export default Layout