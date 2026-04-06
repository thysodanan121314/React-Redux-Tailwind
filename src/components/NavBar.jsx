import { CiSearch } from "react-icons/ci";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartThin } from "react-icons/pi";
import Responsive from "../components/Responsive";
import { useState } from "react";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Model from "./Model";
import Login from "./Login";
import Register from "./Register";
import { setSearchTerm } from "../redux/productSlice";
const links = [
  {
    id: 1,
    title: "Home",
    link: "/",
  },
  {
    id: 2,
    title: "Shop",
    link: "/shop",
  },
  {
    id: 1,
    title: "About",
    link: "/about",
  },
  {
    id: 1,
    title: "Contact",
    link: "/contact",
  },
];
const NavBar = () => {
  const products = useSelector((state) => state.cart.products);
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [login, setLogin] = useState(true);
  const dispatch = useDispatch();
  const [search, setSearch] = useState();
  const navigate = useNavigate();
  const onLogin = () => {
    setLogin(true);
  };
  const onSignUp = () => {
    setLogin(false);
  };
  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(search));
    navigate("/filter-data");
  };
  return (
    <>
      <nav className="container flex justify-between items-center icon-link ">
        <div className="flex items-center uppercase font-bold  text-2xl ">
          <h1 className=""> ZARO</h1>
        </div>
        <div className="hidden lg:block">
          <ul className="flex gap-7  items-center font-semibold">
            {links.map((l) => (
              <li key={l.id} className="hover:text-red-500 hover:border-b-4">
                <Link
                  to={l.link}
                  className="inline-block py-1 px-3  "
                  href={l.link}
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-4 items-center ">
          <button className=" rounded-ful py-2  text-2xl ml-3 sm:block hidden">
            <form
              className="px-3 p-6 flex relative ml-4 "
              onSubmit={handleSearch}
            >
              <input
                type="text"
                placeholder="input text"
                className="border text-sm py-2 rounded-md w-full px-4"
                onChange={(e) => setSearch(e.target.value)}
              />
              <CiSearch className=" absolute  bottom-8 right-5" />
            </form>
          </button>
          <Link
            to="/cart"
            className=" rounded-full relative hover:bg-red-500 hover:text-white py-2 px-2 text-2xl"
          >
            <PiShoppingCartThin />
            {products.length > 0 && (
              <span className=" absolute top-0 w-3 text-xs right-1 rounded-full text-white bg-red-500  flex justify-center items-center">
                {products.length}
              </span>
            )}
          </Link>
          <button
            onClick={() => setOpen(true)}
            className=" rounded bg-red-500 px-4 py-2 text-white ml-2"
          >
            Login
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-3xl"
          >
            {isOpen ? <X /> : <MdMenu />}
          </button>
        </div>
      </nav>
      <Model open={open} setOpen={setOpen}>
        {login ? <Login onSignUp={onSignUp} /> : <Register onLogin={onLogin} />}
      </Model>
      <Responsive setIsOpen={setIsOpen} isOpen={isOpen} />
    </>
  );
};

export default NavBar;
