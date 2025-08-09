import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from "motion/react"

const Testimonials = () => {
  return (
    <motion.div className='flex flex-col justify-center items-center my-24 p-6 md-px-28 '
    initial={{opacity:0.2 ,y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1 , y:0}}
    viewport={{once:true}}>
    <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Customer Testimonials</h1>

    <p className='text-gray-500 mb-8'>What our users are saying?</p>
    <div className='flex flex-wrap gap-6'>
          {testimonialsData.map((testimonial,index)=>(
    
            <div  key={index} className=' bg-white/20 pd-12 shadow-md order w-80 h-90 m-auto cursor-pointer hover:scale-[1.02] transition-all 
             duration-700 rounded-md'>
                
                <div className='flex flex-col items-center'>
                <img width={40} src={testimonial.image} alt=''/>
                    <h2 className='text-xl font-medium'>{testimonial.name}</h2>
                    <p className='text-gray-500 mb-4'>{testimonial.role}</p>
                    <div className='flex mb-4'>
                      {Array(testimonial.stars).fill('').map((item ,index)=>(
                                          <img className='rounded hover:scale-105 transition-all duration-300 cursor-pointer
                                          max-sm:w-10' src={assets.rating_star} alt='' key={index} />
                      
                                      ))}
                    </div>

                    <p className='text-center text:sm text-gray-500'>{testimonial.text}</p>
                </div>
    
            </div>
                
            ))}
          </div>

    </motion.div>
   
  )
}

export default Testimonials