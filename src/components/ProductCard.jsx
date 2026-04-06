// import React from "react";
// import imag from "../assets/Img/iphone-3.webp"
// const ProductCard = () => {
//   return (
//     <div className="w-64 p-4 border rounded-lg shadow-md group relative bg-white transition-transform duration-300 hover:scale-105">
//       {/* Hot Badge */}
//       <div className="absolute top-2 left-2 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full z-50">
//         Hot
//       </div>

//       {/* Image Container */}
//       <div className="relative">
//         <img
//           src={imag} // Replace with your image URL
//           alt="Colorful Pattern Shirt"
//           className="rounded-lg "
//           />
      
//         {/* Hover Icons */}
//         <div className="absolute inset-0 flex items-center justify-center bg-gray-200 bg-opacity-70 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
//           <button className="p-2 bg-white rounded-full shadow-md mx-1">
//             <span role="img" aria-label="Quick View">
//               👁️
//             </span>
//           </button>
//           <button className="p-2 bg-white rounded-full shadow-md mx-1">
//             <span role="img" aria-label="Add to Wishlist">
//               ❤️
//             </span>
//           </button>
//           <button className="p-2 bg-white rounded-full shadow-md mx-1">
//             <span role="img" aria-label="Compare">
//               ❌
//             </span>
//           </button>
//         </div>
//       </div>

//       {/* Product Details */}
//       <div className="mt-4 text-center">
//         <p className="text-sm text-gray-500">Clothing</p>
//         <h3 className="font-medium text-lg">Colorful Pattern Shirts</h3>
//         <div className="flex justify-center items-center space-x-1 text-yellow-400 text-sm mt-1">
//           <span>⭐</span>
//           <span>⭐</span>
//           <span>⭐</span>
//           <span>⭐</span>
//           <span>⭐</span>
//         </div>
//         <div className="flex items-center justify-center mt-2">
//           <span className="text-lg font-semibold text-green-600">$238.85</span>
//           <span className="text-sm text-gray-500 line-through ml-2 transition-transform duration-300 hover:scale-105">$245.8</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
import { IoBagCheckOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

const ProductCard = ({product}) => {
  const dispatch=useDispatch()
  const handleAddToCart=(e,product)=>{
e.preventDefault();
e.stopPropagation();
     dispatch(addToCart(product))
    //  alert("Add to cart successfully")
  }
  return (
    <Link to={`/product/${product.id}`}>
    
    <div className=" rounded-lg shadow-lg border border-red-100 group p-4 relative transform transition-transform duration-150 hover:scale-105">
      <div className="rounded-sm hover:scale-105">
      <div className="py-1 px-2 absolute rounded-lg font-bold text-white bg-pink-600">Hot</div>
        <img src={product.image} alt="" className=" " />
      {/* <div className=" absolute flex items-center">
        <button>
          <span>👁️</span>
          <span>❤️</span>
          <span>❌</span>
        </button>
      </div> */}
      </div>
      <div className="flex flex-col gap-1">
         <p>{product.type}</p>
         <h2 className=" font-semibold">{product.name}</h2>
         <div>
            <span>⭐</span>
            <span>⭐</span>
            <span>⭐</span>
            <span>⭐</span>
            <span>⭐</span>
         </div>
         <div className=" flex justify-between">
          <div className="flex gap-2 justify-center items-center">
            <h2>${product.price}</h2>
            <p className=" line-through text-gray-400 text-sm">${product.price}</p>
          </div>
          <button className=" py-2 px-2 text-xl rounded-full bg-red-500 text-white transition-transform duration-150 hover:scale-125">
             <IoBagCheckOutline onClick={(e)=>handleAddToCart(e,product)}/>
          </button>
         </div>
      </div>
    </div>
    </Link>
  )
}

export default ProductCard
