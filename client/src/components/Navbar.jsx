import React, { useContext } from 'react'
import {assets} from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContex'

const Navbar = () => {
    const {user, setshowLogin}=useContext(AppContext)
    

    

    const navigate=useNavigate()
    return (
    <div className='flex items-center justify-between py-4'>
        <Link to='/'><img src={assets.logo} alt="" className='w-28 sm:32 lg:40'/></Link>

        <div>
            {
                user ?
                <div className='flex text-center items-center gap-2 '>
                    <button onClick={()=>navigate('/buy')} className='flex items-center gap-2 bg-blue-200 px-4 sm:px-6 py-1.5 sm:py-3
                    rounded-full hover:scale-105 transition-all duration-700'>
                        <img className='w-5' src={assets.credit_star} alt='' />
                        <p className='text-xs sm:text-sm font-m text-grey-600 cursor-pointer'>Credit left :50
                        </p>
                        </button>
                    <p className='text-grey-600 mx-sm:hidden pl-4 '>Hii, Cubies</p>
                    <div className='relative group flex items-center justify-between  '>
                        <img src={assets.profile_icon} className='w-10 drop-shadow ml-1 sm:ml-1' alt=''/>
                    
                    <div className='absolute hidden group-hover:block 
                    top-0 right-0 z-10 text-black rounded pt-12'>
                        <ul className='list-none m-0 p-2 bg-white
                        rounded-md text-sm border-none'>
                            <li className='cursor-pointer py-1 px-2 pr-10'>Logout</li>
                        </ul>
                    </div>
                    </div>
                </div>
                :
            
            <div className='flex items-center gap-2 sm:gap-5'>
                <p  onClick={()=>navigate('/buy')}className='cursor-pointer'>Pricing</p>
                <button onClick={()=>setshowLogin(true)} className='bg-zinc-800 text-white px-10 py-2 text-base rounded-full'>Login</button>
            </div>
            }

        </div>
        

    </div>
  )
}

export default Navbar
