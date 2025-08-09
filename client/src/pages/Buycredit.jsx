import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/AppContex'
import { motion } from "motion/react"

export const Buycredit = () => {
  const {user}= useContext(AppContext)
  return (
    
    <motion.div className='text-center pt-14 mb-10'
    initial={{opacity:0.2 ,y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1 , y:0}}
    viewport={{once:true}}>
    <button className='bg-gray-100 border border-gray-400 px-8 py-2 mb-4 rounded-full'>
      Our Plans
    </button>
    <h1 className='text-center text-3xl font-medium mb-6 sm:mb-10'>Choose the plans</h1>

    <div className='flex flex-wrap  justify-center gap-6 text-left'>
      
      {plans.map((item,index)=>(
        <div key={index}
        className='bg-white drop-shadow-sm border border-gray-300 rounded-lg py-12 px-8  text-gray-600 hover-scale-105
         transition-all duration-500 w-70'>
          <img src={assets.logo_icon} alt='' width={40}/>
          <p className='mt-3 mb-3 font-semibold' >{item.id}</p>
          <p className='text-sm'>{item.desc}</p>
          <p className='mt-6'><span className='font-medium text-3xl'>${item.price}</span> /{item.credits} credits</p>
          <button className='w-full text-sm bg-gray-900 text-white py-2 px-12 rounded-md mt-8'>
            {user ?'purchase' :'Get Started'}</button>

        </div>
      ))}
    </div>
   
  
  
</motion.div>
  )
}
