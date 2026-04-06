import { motion } from "framer-motion";
import image from "../assets/Img/Free Photo _ Medium shot smiley man wearing headphones.jpg";
import { SlideLeft, SlideRight } from "../uitity/amimation";

const ImageSection = () => {
  return (
    <div className="grid py-12  md:grid-cols-2 space-y-6 grid-cols-1 container gap-x-8">
      <motion.div
       variants={SlideRight(0.3)}
             initial="hidden"
             whileInView="visible"
      >
        <img src={image} className="h-80 rounded" alt="" />
      </motion.div>
      <motion.div
       variants={SlideLeft(0.5)}
             initial="hidden"
             whileInView="visible"
      className=" flex  items-start lg:px-6 lg:space-y-3 justify-center flex-col gap-1">
        <h6 className=" text-x text-red-300">Quantity Beutifull Brand</h6>
        <h1 className=" text-4xl font-bold">
          Relaxing <span>Shopping❤️</span>
        </h1>
        <p className=" text-gray-400">
          Lore adipisicing elit. repellat repellendus qui voluptas deserunt
          dolorem nostrum voluptatibus provident? Pariatur!
        </p>
        <div className="flex space-x-3">
          <button className=" font-bold bg-red-500 text-white white-btn flex border border-primary rounded  px-4 items-center gap-2 mt-4">
            Shop Now
          </button>
          <button className=" font-bold py-2 text-red-500 white-btn flex border border-primary rounded  px-4 items-center gap-2 mt-4">
            Register
          </button>
        </div>
      </motion.div>
    </div>
  );
};
export default ImageSection;
