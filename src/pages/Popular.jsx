import { useGSAP } from '@gsap/react'
import popularDish1 from '../assets/Images/popular-onigiri.webp'
import popularDish2 from '../assets/Images/popular-spring-rols.webp'
import popularDish3 from '../assets/Images/popular-sushi-rolls.webp'
import gsap from 'gsap/all'

const popularDishesInfo = [
    { name: 'Onigiri', price: 10.99, img: popularDish1 },
    { name: 'Spring Rolls', price: 15.99, img: popularDish2 },
    { name: 'Sushi Rolls', price: 19.99, img: popularDish3 },
]

const Popular = () => {

    useGSAP(() => {
        gsap.from('.popular-card', {
            scrollTrigger:{
                trigger: '#popular',
                start: 'top 70%'
            },
            opacity:0,
            y:30,
            stagger: .3,
            delay: .3,
            ease: 'power1.inOut'
        })
    }, [])
    return (
        <section id='popular' className='py-10 lg:py-20'>
            <div className="max-w-sm sm:max-w-2xl lg:max-w-4xl mx-auto px-5">
                <p className="mini-section-title text-center">The Best Food</p>
                <p className="mt-3 section-title text-center">Popular Dishes</p>
                <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 sm:mt-25 lg:grid-cols-3 gap-x-10 gap-y-20">
                    {popularDishesInfo.map(info => (
                        <div key={info.name} className="popular-card group relative pt-15 px-5 pb-5 bg-orange-100 text-dark-primary rounded text-center">
                            <img src={info.img} alt={info.name} className='absolute -top-15 left-1/2 -translate-x-1/2 w-50 group-hover:-translate-y-1 transition-element' />
                            <p className="text-lg font-bold">{info.name}</p>
                            <p>Japanese Dish</p>
                            <p className="mt-3 font-bold text-3xl text-light-accent dark:text-dark-accent">{info.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Popular