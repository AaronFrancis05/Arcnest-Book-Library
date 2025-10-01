'use client'
import React from 'react'
import  Link from 'next/link'
import {FaMoon, FaSun} from 'react-icons/fa'
import ContextLayout from '@providers/ContextProvider'
import { useContext } from 'react'

const Nav = () => {
  const {dark,handleClick}=useContext(ContextLayout)

  
  
  return (
    <nav className='flex flex-col   sticky top-0 z-50   border-none outline-none p-4 '>
        {/* DESKTOP NAVIGATION */}
      <div className='max-sm:hidden  w-full flex justify-between items-center gap-4 p-1 sm:bg-gray-200   sm:rounded-lg border-2 sm:border-gray-300 '>
           <div className='flex w-1/5 items-center justify-start sm:pl-3 md:pl-10'>
         
                  <Link href={'/'}><img src={'/logo.jpg'} alt="logo" className='w-20 h-20 cursor-pointer rounded-2xl' /></Link>
           </div>

        <div className='flex w-2/5 max-md:w-3/6 justify-evenly items-center '>
          <div onClick={handleClick} className='h-7 w-15 rounded-xl  cursor-pointer flex px-2 gap-2 items-center border-2 
           border-teal-400 relative' >
            <FaSun className='text-yellow-400 text-xl' /> <div className={`w-5 h-5  rounded-full absolute ${dark ?"right-2 bg-white":"left-2 bg-gray-500"}`}/> <FaMoon className='text-teal-700' /> </div>
            <Link href={'/'}>Home</Link>
            <Link href='/#services'>Services</Link>
            <Link href='.#pricing'>Pricing</Link>

           </div>

              <div className='flex max-md:w-2/6   w-1/5 items-center justify-evenly'>
                <Link href={'#'}>Signin</Link>
                <Link href={'#'}>Get Started</Link>
           </div>

        </div>
    </nav>
  )
}

export default Nav
