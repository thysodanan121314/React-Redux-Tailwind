// import { useState } from "react";
// import ProductCard from "../components/ProductCard";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { selectBtn } from "../redux/productSlice";

// const btn = [
//   // {
//   //   // type: "All",
//   // },
//   {
//     type: "phone",
//   },
//   {
//     type: "Clothing",
//   },
//   {
//     type: "computer",
//   },
// ];
// const Shop = () => {
//   const navigate = useNavigate();
//   const [select, setSelect] = useState();
//   const products = useSelector((state) => state.product.products);
//   const dispatch = useDispatch();

//   const handleClick = () => {
//     dispatch(selectBtn(select));
//     navigate("/select-data");
//   };
//   return (
//     <div className="container py-8">
//       <h1 className=" text-center pb-2 text-2xl font-bold">
//         Product Shopping <span className="text-red-500">Categories</span>{" "}
//       </h1>
//       <div className="text-center flex justify-center gap-6 py-7">
//         {btn.map((b,index) => (
//           <div key={index} >
//             <button
//               onClick={() => {setSelect(b.type);handleClick();}}
//               className=" py-2 px-6 b text-black border rounded-lg font-bold"
//             >
//               {b.type}
//             </button>
//           </div>
//         ))}
//       </div>
//       <div className=" gap-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         {products.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Shop;
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectBtn } from "../redux/productSlice";

const btn = [
  { type: "All" },
  { type: "HeadPhone" },
  { type: "Phone" },
  { type: "computer" },
  { type: "watch" },
];

const Shop = () => {
  const navigate = useNavigate();
  // const [select, setSelect] = useState("");
  const products = useSelector((state) => state.product.products);
  const dispatch = useDispatch();

  const handleClick = (type) => {
    dispatch(selectBtn(type)); // Use type instead of relying on select
    navigate("/select-data");
  };
  return (
    <div className="container py-8">
      <h1 className="text-center pb-2 text-2xl font-bold">
        Product Shopping <span className="text-red-500">Categories</span>
      </h1>
      <div className="text-center grid grid-cols-2 container sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 py-7 space-y-2">
        {btn.map((b, index) => (
          <div key={index} >
            <button
              onClick={() => handleClick(b.type)} // Pass b.type directly
              className="py-2 px-6 text-black border rounded-lg font-bold"
            >
              {b.type}
            </button>
          </div>
        ))}
      </div>
      <div className="gap-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;