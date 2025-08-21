import { useGSAP } from '@gsap/react'
import homeImg from '../assets/Images/home-sushi-rolls.webp'
import homeTitleImg from '../assets/Images/home-sushi-title.png'
import { SplitText } from 'gsap/all'
import gsap from 'gsap/all'

const Home = () => {

    useGSAP(() => {
        const homeParaSplit = new SplitText('.home-para', {
            type: 'lines'
        })

        gsap.from('.home-title', {
            y: 20,
            opacity: 0,
            duration: .3,
            ease: 'power1.inOut'
        })

        gsap.from(homeParaSplit.lines, {
            delay: .3,
            y: 5,
            opacity: 0,
            stagger: 0.05,
            ease: 'power1.inOut'
        })

        gsap.from('.home-btn', {
            delay: .9,
            y: 5,
            opacity: 0,
            ease: 'power1.inOut'
        })

        gsap.from('.home-img', {
            delay: 1.5,
            x: 20,
            opacity: 0,
            ease: 'power1.inOut'
        })
    }, [])
    return (
        <section id='home' className='pt-15 pb-10 lg:pb-20 lg:pt-30'>
            <div className="custom-container">
                <div className="flex flex-col gap-15 lg:gap-0 lg:flex-row">
                    {/* Home data */}
                    <div className="flex flex-col justify-center lg:w-1/2 lg:items-start ">
                        <div className="flex flex-col items-center justify-center text-center lg:items-start lg:text-start">
                            <p className="home-title text-4xl font-bold sm:text-6xl  xl:text-7xl">
                                Enjoy Delicious <br /> <img src={homeTitleImg} alt="Home title Img" className='w-10 inline-block' /> Sushi Food
                            </p>
                            <p className='home-para mt-5 sm:text-lg lg:text-xl'>
                                Enjoy a good dinner with the best dishes in the restaurant and improve your day.
                            </p>
                            <div className="home-btn mt-10 flex justify-center gap-3 lg:justify-start">
                                <a href="#projects" aria-label='Navigate to Project page' className='btn-woBg'>
                                    See Projects
                                </a>

                                <a href="#contact" aria-label='Navigate to Contact page' className='btn-wBg'>
                                    Contact Me
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Home image */}
                    <div className="flex items-center justify-center lg:w-1/2">
                        <img src={homeImg} alt="Home Image" className='home-img w-50 sm:w-60 lg:w-110 xl:w-120' />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Home