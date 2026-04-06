import { useDispatch, useSelector } from "react-redux";
import emptyImage from "../assets/Img/—Pngtree—empty shopping cart icon_4436013.png";
import { FaTrashAlt } from "react-icons/fa";
import { decrement, increment, removeFromCart } from "../redux/cartSlice";
import { useState } from "react";
import Model from "../components/Model";
import ChangeAddress from "../components/ChangeAddress";

const Cart = () => {
  const dispatch = useDispatch();
  const [address, setAddress] = useState("kandle Province");
  const [open, setOpen] = useState(false);
  const cart = useSelector((state) => state.cart);
  return (
    <>
      {cart.products.length > 0 ? (
        <div className=" flex flex-col lg:flex-row justify-around">
          <div className="flex flex-col lg:w-full">
            {cart.products.map((p) => (
              <div
                key={p.id}
                className="shadow py-2 space-y-4 flex justify-evenly items-center"
              >
                <div>
                  <img className="w-64" src={p.image} alt="" />
                </div>
                <div>
                  <h1 className=" text-2xl font-bold">{p.text}</h1>
                  <h2 className=" font-medium py-2">
                    {p.quantity} X ${p.price} ={" "}
                    {(p.price * p.quantity).toFixed(2)}
                  </h2>
                  <div className="flex gap-4 pt-3">
                    <button
                      onClick={() => dispatch(decrement(p.id))}
                      className=" py-1 px-3 font-bold text-white rounded-md bg-red-400"
                    >
                      -
                    </button>
                    <button
                      onClick={() => dispatch(increment(p.id))}
                      className=" py-1 px-2 font-bold text-white rounded-md bg-blue-400"
                    >
                      +
                    </button>
                    <button
                      onClick={() => dispatch(removeFromCart(p.id))}
                      className=" text-3xl"
                    >
                      <FaTrashAlt />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="shadow-md space-y-3 lg:p-16 px-9 py-7 flex flex-col">
            <h1 className=" font-bold text-xl">CART TOTALS</h1>
            <div className="flex justify-between border-b">
              <h3>TOTAL ITEMS:</h3>
              <h2>{cart.totalQuantity}</h2>
            </div>
            <div className="flex justify-between border-b">
              <h2>Shipping to </h2>
              <h2>{address}</h2>
              <button onClick={() => setOpen(!open)}>ChangeAddress</button>
            </div>
            <div className=" flex justify-between border-b">
              <h2>Total Price:</h2>
              <h2>{cart.totalPrice}</h2>
            </div>
            <button className=" rounded-md py-1 text-white bg-red-500">
              Proced check
            </button>
          </div>

          <Model setOpen={setOpen} open={open}>
            <ChangeAddress setAddress={setAddress} setOpen={setOpen} />
          </Model>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center py-5">
          <img className="w-72 h-72" src={emptyImage} alt="" />
          <h1 className=" font-extrabold">
            You still not add product to the Cart
          </h1>
        </div>
      )}
    </>
  );
};

export default Cart;
