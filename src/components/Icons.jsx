import { LuMessageCircleMore } from "react-icons/lu";
import { FaRegHandshake } from "react-icons/fa6";
import { FaHandHoldingUsd } from "react-icons/fa";
import { FaCaravan } from "react-icons/fa";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "../uitity/amimation";

const Icons = () => {
  return (
    <motion.div
    
    variants={SlideLeft(0.3)}
    initial="hidden"
    whileInView="visible"
    className=" container py-14 grid grid-cols-1  md:grid-cols-3 lg:grid-cols-4 gap-7">
      <div className="flex item-center shadow-xl  rounded-lg  py-7 px-3 gap-4 transition-transform duration-150 hover:scale-105">
       <div className=" text-5xl text-red-500">
        <FaCaravan/>
        </div> 
       <div>
        <h1 className=" font-bold">Free Shipping</h1>
        <p className=" text-gray-400">On all orders defualt $99</p>
       </div>
      </div>
      <div className="transition-transform duration-150 hover:scale-105 flex item-center shadow-xl  rounded-lg  py-7 px-3 gap-4">
       <div className=" text-5xl text-red-500">
       <FaRegHandshake/>
        </div> 
       <div>
        <h1 className=" font-bold">Secure Payment</h1>
        <p className=" text-gray-400">We ensure secure payment</p>
       </div>
      </div>
      <div className="transition-transform duration-150 hover:scale-105 flex item-center shadow-xl  rounded-lg  py-7 px-3 gap-4">
       <div className=" text-5xl text-red-500">
       <FaHandHoldingUsd/>
        </div> 
       <div>
        <h1 className=" font-bold">Free Shipping</h1>
        <p  className=" text-gray-400">30 Day return Policy</p>
       </div>
      </div>
      <div className="transition-transform duration-150 hover:scale-105 flex item-center shadow-xl  rounded-lg  py-7 px-3 gap-4">
       <div  className="text-5xl text-red-500">
       <LuMessageCircleMore/>
        </div> 
       <div>
        <h1 className=" font-bold">Online Support</h1>
        <p className=" text-gray-400">24/7 always support</p>
       </div>
      </div>
    </motion.div>
  )
}

export default Icons
