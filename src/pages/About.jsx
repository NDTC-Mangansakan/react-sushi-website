import aboutImg from '../assets/Images/about-sushi.webp'
import aboutTitleImg from '../assets/Images/about-sushi-title.png'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap/all'

const About = () => {

    useGSAP(() => {
        gsap.from('.about-data', {
            scrollTrigger: {
                trigger: '#about',
                start: 'top 70%'
            },
            delay: .3,
            opacity: 0,
            x: -50,
            ease: 'power1.inOut'
        })

        gsap.from('.about-img', {
            scrollTrigger: {
                trigger: '#about',
                start: 'top 50%'
            },
            delay: .3,
            opacity: 0,
            x: 50,
            ease: 'power1.inOut'
        })
    }, [])
    return (
        <section id='about' className='py-10 lg:py-20'>
            <div className="custom-container">
                <div className="flex flex-col gap-10 lg:gap-0 lg:flex-row-reverse">

                    {/* About data */}
                    <div className="flex flex-col items-center justify-center lg:w-1/2">
                        <div className="about-data text-center lg:text-start">
                            <p className="mini-section-title">
                                About Us
                            </p>
                            <p className="section-title mt-5">
                                We Provide <img src={aboutTitleImg} alt="About title image" className='inline-block w-10' /> <br /> Healthy Food
                            </p>
                            <p className="section-text">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam ad quaerat amet in? Laudantium ducimus exercitationem aperiam officiis doloribus ex omnis doloremque dolor voluptate adipisci!
                            </p>
                        </div>
                    </div>

                    {/* About Img */}
                    <div className="flex justify-center items-center lg:w-1/2">
                        <img src={aboutImg} alt="About Image" className='about-img w-50 sm:w-60 lg:w-100' /></div>
                </div>
            </div>
        </section>
    )
}

export default About