import subscribeImg from '../assets/Images/about-sushi.webp'

import { useGSAP } from '@gsap/react'
import { RiSendPlaneLine } from '@remixicon/react'
import gsap from 'gsap/all'

const About = () => {

    useGSAP(() => {
        gsap.from('.sub-data', {
            scrollTrigger: {
                trigger: '#sub',
                start: 'top 70%'
            },
            delay: .3,
            opacity: 0,
            x: 50,
            ease: 'power1.inOut'
        })

        gsap.from('.sub-img', {
            scrollTrigger: {
                trigger: '#sub',
                start: 'top 50%'
            },
            delay: .3,
            opacity: 0,
            x: -50,
            ease: 'power1.inOut'
        })
    }, [])
    return (
        <section id='sub' className='py-10 lg:py-20 px-5'>
            <div className="max-w-sm sm:max-w-2xl lg:max-w-5xl mx-auto bg-amber-950 rounded-3xl">
                <div className="flex flex-col gap-10 lg:gap-0 lg:flex-row-reverse">
                    {/* About data */}
                    <div className="py-5 flex flex-col items-center justify-center lg:w-1/2">
                        <div className="sub-data text-center lg:text-start">
                            <p className="mini-section-title">
                                Newsletter
                            </p>
                            <p className="section-title mt-3 text-light-primary">
                                Subscribe For <br /> Offer Updates
                            </p>
                            <div className="relative mt-10 w-[250px] sm:w-[300px]">
                                <input type="email" className='pl-5 pr-16 py-5 text-dark-primary w-full rounded-3xl bg-light-primary outline border-none' placeholder='Enter Email' />
                                <button aria-label='Send Email' className="text-light-primary p-3 bg-light-accent dark:bg-dark-accent rounded-full absolute top-2 right-2">
                                    <RiSendPlaneLine/>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* About Img */}
                    <div className="hidden lg:flex justify-center items-center lg:w-1/2">
                        <img src={subscribeImg} alt="About Image" className='sub-img w-50 sm:w-60 lg:w-100' /></div>
                </div>
            </div>
        </section>
    )
}

export default About