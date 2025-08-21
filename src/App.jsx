import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import gsap, { ScrollTrigger, SplitText } from 'gsap/all'
import Home from './pages/Home'
import About from './pages/About'
import Popular from './pages/Popular'
import Recently from './pages/Recently'
import Subscribe from './pages/Subscribe'

gsap.registerPlugin(ScrollTrigger, SplitText)
const App = () => {
  return (
    <>
      <Navbar/>
      <Home/>
      <About/>
      <Popular/>
      <Recently/>
      <Subscribe/>
      <Footer/>
    </>
  )
}

export default App