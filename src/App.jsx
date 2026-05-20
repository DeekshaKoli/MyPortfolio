import React from 'react'
import {Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contacts from './pages/Contacts'
import Layout from './Components/Layout'
import Footer from './Components/Footer'

const App = () => {
  return (
    <>
      <Layout/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>

<Footer/>

    </>


  )
}

export default App