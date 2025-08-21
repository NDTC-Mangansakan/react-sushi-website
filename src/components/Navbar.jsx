import { RiCloseLine, RiCodeSSlashLine, RiMenuLine, RiMoonLine, RiSunLine } from '@remixicon/react'
import React, { useEffect, useState } from 'react'
import { navLinks } from '../../consts/consts'

import logo from '../assets/Images/logo.png'

const Navbar = () => {
  const [isOpenNav, setIsOpenNav] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isDarkMode, setIsDarkMode] = useState(false)

  const handleOpenNav = () => setIsOpenNav(prev => !prev)
  const handleDarkMode = () => setIsDarkMode(prev => !prev)

  // Sync dark mode with system preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

    // Set initial theme
    setIsDarkMode(mediaQuery.matches)

    // Listen for system changes
    const handleChange = (e) => {
      setIsDarkMode(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [])

  // Apply dark mode class to <html>
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
    console.log("changed theme:", isDarkMode ? "dark" : "light")
  }, [isDarkMode])

  // Intersection observer for active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0,
    }

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    navLinks.forEach(item => {
      const section = document.querySelector(item.href)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className='sticky top-0 right-0 left-0 h-[10vh] flex items-center z-99 bg-light-primary dark:bg-dark-primary'>
      <div className="custom-container">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-1">
            <span className="text-light-accent dark:text-dark-accent">
              <img src={logo} alt="logo" className='w-8' />
            </span>
            <p className="text-lg font-bold italic">Sushi</p>
          </div>

          {/* For below large screens*/}
          <div className="relative flex items-center gap-3 lg:hidden">
            <span aria-label='Toggle Dark mode button' className="cursor-pointer hover:text-light-accent dark:hover:text-dark-accent transition-element"
              onClick={handleDarkMode}>
              {isDarkMode ? <RiMoonLine /> : <RiSunLine />}
            </span>

            <span aria-label='Open nav bar for small screens button' className="cursor-pointer hover:text-light-accent dark:hover:text-dark-accent transition-element"
              onClick={handleOpenNav}>
              <RiMenuLine />
            </span>

            <div className={`fixed top-0 right-0 h-screen w-[250px] bg-light-primary dark:bg-dark-primary light-shadow dark:dark-shadow transition-element flex flex-col items-start gap-10 text-xl font-bold pl-10 pt-20 ${isOpenNav ? 'translate-x-0' : 'translate-x-100'}`}>
              {navLinks.map(link => (
                <a key={link.href}
                  href={link.href}
                  aria-label={`Naviagate to ${link.linkName} page`}
                  className={`${activeSection === link.href && 'text-light-accent dark:text-dark-accent'} hover:text-light-accent dark:hover:text-dark-accent transition-element`}
                  onClick={handleOpenNav}>
                  {link.linkName}
                </a>
              ))}
              <span aria-label='Close nav bar for small screens button' className="absolute top-5 right-10 cursor-pointer hover:text-light-accent dark:hover:text-dark-accent transition-element" onClick={handleOpenNav} >
                <RiCloseLine size={40} />
              </span>
            </div>
          </div>

          {/* For large screens and above */}
          <div className="hidden items-center gap-10 lg:flex">
            {navLinks.map(link => (
              <a key={link.href}
                href={link.href}
                aria-label={`Naviagate to ${link.linkName} page`}
                className={` ${activeSection === link.href && 'text-light-accent dark:text-dark-accent'} hover:text-light-accent dark:hover:text-dark-accent transition-element`}>
                {link.linkName}
              </a>
            ))}
            <span aria-label='Toggle Dark mode button' className="cursor-pointer hover:text-light-accent dark:hover:text-dark-accent transition-element"
              onClick={handleDarkMode}>
              {isDarkMode ? <RiMoonLine /> : <RiSunLine />}
            </span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar