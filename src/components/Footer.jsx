import { RiCopyrightLine, RiFacebookCircleFill, RiInstagramFill, RiTwitterFill } from '@remixicon/react'
import logo from '../assets/Images/logo.png'
import card1 from '../assets/Images/footer-card-1.png'
import card2 from '../assets/Images/footer-card-2.png'
import card3 from '../assets/Images/footer-card-3.png'
import card4 from '../assets/Images/footer-card-4.png'

const Footer = () => {
  return (
    <footer className='pt-25 pb-10'>
      <div className="custom-container">
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:gap-10 lg:grid-cols-6 text-center lg:text-start">

          <div className='sm:col-span-2'>
            <div className="flex justify-center lg:justify-start items-center gap-1">
              <span className="text-light-accent dark:text-dark-accent">
                <img src={logo} alt="logo" className='w-8' />
              </span>
              <p className="text-lg font-bold italic">Sushi</p>
            </div>
            <p className="mt-3">Food for the body is not enough. There must be food for the soul</p>
          </div>

          <div>
            <p className="font-bold text-lg">Main Menu</p>
            <div className="mt-3 flex flex-col gap-2">
              <a href="#aboutus">About</a>
              <a href="#menu">Menus</a>
              <a href="#offer">Offer</a>
              <a href="#events">Events</a>
            </div>
          </div>

          <div>
            <p className="font-bold text-lg">Information</p>
            <div className="mt-3 flex flex-col gap-2">
              <a href="#aboutus">Contact</a>
              <a href="#menu">Order and Returns</a>
              <a href="#offer">Videos</a>
              <a href="#events">Reservation</a>
            </div>
          </div>

          <div>
            <p className="font-bold text-lg">Address</p>
            <div className="mt-3 flex flex-col gap-2">
              <a href="#aboutus">Prk. Ilang-ilang, Poblacion <br />President Quirino</a>
              <a href="#menu">9am - 11am</a>
            </div>
          </div>

          <div>
            <p className="font-bold text-lg">Social Media</p>
            <div className="mt-3 flex items-center justify-center lg:justify-start gap-3">
              <a href="#socials"><RiFacebookCircleFill/></a>
              <a href="#socials"><RiInstagramFill /></a>
              <a href="#socials"><RiTwitterFill /></a>
            </div>
          </div>

        </div>

        <div className="mt-30 flex flex-col gap-y-5 sm:gap-y-0 sm:flex-row sm:justify-between items-center">
          <p className='flex items-center gap-1 text-sm'><RiCopyrightLine size={15}/> Copyright Ishaq Mangansakan. All rights reserved</p>

          <div className="flex items-center gap-2">
            <a href="#card"><img src={card1} alt="card 1" className='w-8' /></a>
            <a href="#card"><img src={card2} alt="card 2" className='w-8' /></a>
            <a href="#card"><img src={card3} alt="card 3" className='w-8' /></a>
            <a href="#card"><img src={card4} alt="card 4" className='w-8' /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer