import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"

const Description = () => {
  return (
    <motion.div className='flex flex-col justify-center items-center my-24 p-12 md-px-28 '
    initial={{opacity:0.2 ,y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1 , y:0}}
    viewport={{once:true}}>
        <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Create AI Images</h1>

        <p className='text-gray-500 mb-8'>Turn imagination into visual</p>

        <div className='flex  gap-8'>
            <img src={assets.sample_img_1} alt='' className='w-40
            xl:w-96 rounded-lg '/>
            <div className='flex flex-col mb-4 '>
                <h2 className='font-medium text-3xl sm:text-4xl mb-4 '>Introduction to AI-powered text to image generator</h2>
                <p className='text-gray-500 mb-4 '>An AI-powered text-to-image generator is a tool that converts textual descriptions into v
                    isually stunning images using artificial intelligence. 
                     Analyze text input and generate corresponding images with remarkable accuracy. </p>
                <p className='text-gray-500 '>They are widely used in creative fields, content generatiosign, enabling
                      users to create unique visuals without the need for artistn, and deic skills. This generators
                       have revolutionized digital art,
                     making it more accessible and efficient for designers, marketers, and
                      everyday users.</p>
            </div>
        </div>
    </motion.div>
  )
}

export default Description