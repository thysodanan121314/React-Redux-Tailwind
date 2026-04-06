import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  const products = useSelector((state) => state.product.products);
  const [product, setProduct] = useState({});
  useEffect(() => {
    const newProduct = products.find((i) => i.id === parseInt(id));
    setProduct(newProduct);
  }, [id, product]);
  return (
    <div className="flex pb-12 flex-col lg:flex-row justify-evenly container items-center">
      <img src={product.image} alt="" className="w-64"/>
      <div className=" space-y-2">
        <h3 className=" text-4xl font-bold">{product.text}</h3>
        <h3>
          Rating 3.9 <FaStar className=" text-yellow-500" />
        </h3>
        <h3 className=" font-semibold text-2xl">${product.price}</h3>
        <p className=" text-gray-400">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ad, at.</p>
        <div className=" flex gap-5">
            <button className=" py-2 font-bold px-3 bg-red-600 text-white rounded-md ">Add to Cart</button>
            <button className=" py-2 font-bold px-3 bg-pink-500 text-white rounded-md ">Go to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default Product;
