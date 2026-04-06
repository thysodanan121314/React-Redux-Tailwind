import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
import { Link, useNavigate } from 'react-router-dom'
import { selectBtn } from '../redux/productSlice'
const btn = [
  { type: "All" },
  { type: "HeadPhone" },
  { type: "Phone" },
  { type: "computer" },
  { type: "watch" },
];
const SelectData = () => {
  const navigate = useNavigate();
  // const [select, setSelect] = useState("");
  const dispatch = useDispatch();

  const handleClick = (type) => {
    dispatch(selectBtn(type)); // Use type instead of relying on select
    navigate("/select-data");
  };
    const products=useSelector(state=>state.product.selectData)
    return (
      <div className='container py-5'>
          <h2 className=' text-center text-2xl  font-bold'> Product</h2>
          <div className="text-center grid grid-cols-3 sm:container sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 space-y-2 py-3">
        {btn.map((b, index) => (
          <div key={index} className=''>
            <button
              onClick={() => handleClick(b.type)} // Pass b.type directly
              className="py-2 px-5 text-black border transition-transform duration-150 hover:scale-105 hover:text-white hover:bg-red-500 rounded-lg font-bold"
            >
              {b.type}
            </button>
          </div>
        ))}
      </div>
          <div className=" gap-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-center">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
      </div>
    )
}

export default SelectData
