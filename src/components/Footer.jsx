import { motion } from 'framer-motion'
import { Facebook } from 'lucide-react'
import React from 'react'
import { FaFacebook, FaGithub, FaLine, FaTiktok, FaTwitter } from 'react-icons/fa'
import { SlideLeft, SlideRight } from '../uitity/amimation'
const Footer = () => {
  return (
    <footer className='text-white py-12 bg-red-500 font-semibold'>
      <div className=' grid grid-cols-1 md:grid-cols-3 gap-9 mx-auto container'>
        <motion.div
         variants={SlideLeft(0.5)}
               initial="hidden"
               whileInView="visible"
        className=''>
            <h1 className=' mb-3 text-xl'>Web-Shop</h1>
            <p>Your one-step foot all your need Shop with use and expreience the online shoppitn experience...</p>
        </motion.div>
        <motion.div
           variants={SlideRight(1)}
                 initial="hidden"
                 whileInView="visible"
        className='flex flex-col md:items-center'>
            <h1 className='text-xl mb-3'>Quick Links</h1>
            <ul>
                <li>Home</li>
                <li>Shop</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </motion.div>
        <motion.div
         variants={SlideRight(0.5)}
               initial="hidden"
               whileInView="visible"
         className=''>
            <h1 className=' text-2xl'>Follow Us</h1>
            <div className='flex flex-col gap-6'>
                <div className='flex gap-6 mt-3 text-2xl'>

                <a href="">
                  <FaFacebook className='transition-transform duration-150 hover:scale-150'/>
                </a>
                <a href="">
                  <FaTwitter className='transition-transform duration-150 hover:scale-150'/>
                </a>
                <a href="">
                  <FaGithub className='transition-transform duration-150 hover:scale-150'/>
                </a>
                <a href="">
                  <FaLine className='transition-transform duration-150 hover:scale-150'/>
                </a>
                </div>
                <div className='flex'>
                    <input className='w-full rounded-l-lg outline-none border-none px-1 border text-white bg-red-400 rounded-sm' type="text" />
                    <button className=' text-white border rounded py-1 px-2 transition-transform duration-150 hover:scale-100'>Submite</button>
                </div>
            </div>
        </motion.div>
      </div>
      <motion.div 
       variants={SlideRight(0.5)}
             initial="hidden"
             whileInView="visible"
        className=' py-8'>
        <div className='container py-6 border-t mx-auto flex flex-col md: justify-between md:items-center'>
         <h1>&copy:2025 WebShop All right reserved</h1>
         <h2>Privacy Poliy Terms & conditions</h2>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer
