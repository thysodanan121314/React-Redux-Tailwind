import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { data } from "../assets/data";
import { setProduct } from "../redux/productSlice";
import { MdOutlineNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import InforSection from "../components/InforSection";
import Icons from "../components/Icons";
import ImageSection from "../components/ImageSection";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "../uitity/amimation";

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);
  useEffect(() => {
    dispatch(setProduct(data));
  });
  // const settings = {
  //   dots: true,
  //   infinite: true,
  //   speed: 500,
  //   slidesToShow: 6,
  //   slidesToScroll: 2
  // };
  return (
    <div>
      <InforSection/>
      <Icons/>
      <ImageSection/>
        {/* <div className="flex justify-between">
          <h1 className=" font-bold text-xl py-6">Product</h1>
          <div className=" flex gap-2">
            <button className=" rounded-full">
              <MdOutlineNavigateNext className=" bg-red-500 text-white rounded-full " />
            </button>
            <button>
              <GrFormPrevious className=" bg-red-500 text-white rounded-full " />
            </button>
          </div>
        </div>
        <div className=" gap-4 ">
        <Slider {...settings}\ className=" gap-4">
          {products.slice(0,6).map((product) => (
            <div key={product.id} className="flex bg-red-50 flex-col border border-gray-200 rounded-xl py-4 items-center gap-2">
            <div className=" rounded-lg px-2">
            <img src={product.image} alt="" className="rounded-md "/>
            </div>
            <h2 className=" font-medium">{product.name}</h2>
            </div>
            ))}
            </Slider>
            </div>
            </div>
            <div> */}
        <motion.div
           variants={SlideRight(0.5)}
                 initial="hidden"
                 whileInView="visible"
        className="container py-8">    
        <h1 className=" py-4 text-2xl font-bold">
          Popular <span className="text-red-500">Categories</span>{" "}
        </h1>
        <div className="  gap-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0,8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-6">

        <Link to="/shop" className=" py-3 px-5 rounded-md  font-bold bg-red-500 text-white transition-transform duration-150 hover:scale-125">See All</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
