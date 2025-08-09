import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"

export const Result = () => {

  const [image,setimage] =useState(assets.sample_img_1)
  const [isImageLoaded,setIsImageLoaded]= useState(false)
  const [loading , setLoading]=useState(false)
const [input ,setinput]=useState('')

const onsubmihandler=async(e)=>{

}

  return (
    <motion.form onsubmit={onsubmihandler} className='flex flex-col min-h-[90vh] justify-center items-center'
    initial={{opacity:0.2 ,y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1 , y:0}}
    viewport={{once:true}}>
    <div >
      <div className='relative'>

      
      <img src={assets.sample_img_1}  alt='' className='max-w-sm rounded'/>
      <span className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading ? 'w-full transition-all duration-300':'w-0'}`}/>
      </div>
      <p className={!loading ?'hidden':''}>Loading...</p>
    </div>
{!isImageLoaded &&
    <div className='flex w-full text-white bg-neutral-500 max-w-xl text-sm p-0.5
     mt-10 rounded-full'>
      <input 
      onChange={e =>setinput(e.target.value)} value={input}
      type='text ' placeholder='Describe what you want to generate' 
      className='flex-1 bg-transparent outline-none
      ml-8 mx-sm:w-20 placeholder-color'/>
      <button type='submit' className='
      bg-zinc-900 px-10 py-3 sm:px-16 rounded-full'>
        Generate image
      </button>
    </div>
}
{isImageLoaded &&
    <div className='flex gap-2 flex-wrap justify-center text-white p-0.5 text-sm mt-10 rounded-full'>
      <p onClick={()=>{setIsImageLoaded(true)}} className='bg-transparent border border-zinc-900 text-black px-8 py-3 
      rounded-full cursor-pointer'>Generate Another</p>
      <a href={image} download className='bg-zinc-900  px-8 py-3 rounded-full cursor-pointer'>Download</a>
    </div>
}
    </motion.form>
  )
}

