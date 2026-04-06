import React from "react";
import img from "../assets/Img/—Pngtree—headphones headphones red transparent_9062519.png";
import { section } from "framer-motion/client";
import { FaPlay } from "react-icons/fa";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "../uitity/amimation";

const InforSection = () => {
  return (
    <section className="container py-8 grid grid-cols-1 md:grid-cols-2">
        <div 
        className=" py-3 flex space-y-6 flex-col text-center md:justify-center">

      <motion.h1
       variants={SlideRight(0.3)}
       initial="hidden"
       animate="visible"
      className="text-5xl md:text-6xl font-bold">
        Shopping Give you perfect <span className=" text-red-500">Mental Health</span>
      </motion.h1>
      <motion.p
       variants={SlideRight(0.6)}
       initial="hidden"
       animate="visible"
      className=" text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque.</motion.p>
      <motion.div 
       variants={SlideRight(1)}
       initial="hidden"
       animate="visible"
      className="flex justify-center gap-4">
        <button className=" py-2 px-3 bg-red-500 text-white rounded-lg font-bold transition-transform duration-150 hover:scale-105">Order Now</button>
        <button className="flex font-bold items-center"><FaPlay/>Watch Now</button>
      </motion.div>
        </div>
      <div>
        <motion.div
         variants={SlideLeft(0.3)}
         initial="hidden"
         animate="visible"
        >
          <img src={img} alt="" />
        </motion.div>
      </div>
    </section>
  );
};

export default InforSection;
