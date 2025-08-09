import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react" 


import { AppContext } from '../context/AppContex'
import { useNavigate } from 'react-router-dom'

const Generatebtn = () => {
  const {user,setshowLogin}=useContext(AppContext)

  const navigate=useNavigate()
  const onClickHandler=()=>{
    if(user){
      navigate('/Result')
    }
    else{
      setshowLogin(true)
    }

  }

  return (
    <motion.div className='pb-16 text-center  '
    initial={{opacity:0.2 ,y:100}}
    transition={{duration:1}}
    animate={{opacity:1 , y:0}}
    viewport={{once:true}}>
        <h1 className='font-semibold text-2xl sm:text-4xl  text-neutral-600
          py-6 md:py-16'>See the magic.Try Now</h1>

        <button onClick={onClickHandler} className='inline-flex items-center sm:text-lg text-white bg-black
         w-auto  px-12 py-2.5  hover:scale-105 transition-all duration-300
             rounded-full cursor-pointer'>Generate Image
          <img className='h-6' src={assets.star_group} alt=""/>
        </button>
    </motion.div>
  )
}

export default Generatebtn