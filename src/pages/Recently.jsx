import recentlyImg from '../assets/Images/recently-salmon-sushi.webp'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap/all'

const About = () => {

    useGSAP(() => {
        gsap.from('.recently-data', {
            scrollTrigger: {
                trigger: '#recently',
                start: 'top 70%'
            },
            delay: .3,
            opacity: 0,
            x: -50,
            ease: 'power1.inOut'
        })

        gsap.from('.recently-img', {
            scrollTrigger: {
                trigger: '#recently',
                start: 'top 50%'
            },
            delay: .3,
            opacity: 0,
            x: 50,
            ease: 'power1.inOut'
        })
    }, [])
    return (
        <section id='recently' className='py-10 lg:py-20'>
            <div className="custom-container">
                <div className="flex flex-col gap-10 lg:gap-0 lg:flex-row-reverse">

                    {/* About data */}
                    <div className="flex flex-col items-center justify-center lg:w-1/2">
                        <div className="recently-data text-center lg:text-start">
                            <p className="mini-section-title">
                                Recently Added
                            </p>
                            <p className="section-title mt-5">
                                Sushi Samurai <br /> Salmon Cheese
                            </p>
                            <p className="section-text">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Suscipit sunt labore dicta necessitatibus quo neque incidunt perferendis sint itaque ad.
                            </p>
                            <div className="recently-btn mt-10 flex justify-center lg:justify-start">
                                <a href="#contact" aria-label='Navigate to Contact page' className='btn-wBg'>
                                    Order Now
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* About Img */}
                    <div className="flex justify-center items-center lg:w-1/2">
                        <img src={recentlyImg} alt="About Image" className='recently-img w-50 sm:w-60 lg:w-100' /></div>
                </div>
            </div>
        </section>
    )
}

export default About