import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import NavBar from "./components/NavBar"
import Footer from "./components/Footer"
import Cart from "./pages/Cart"
import Product from "./pages/Product"
import Shop from "./pages/Shop"
import FilterData from "./pages/FilterData"
import SelectData from "./pages/SelectData"

const App = () => {
  return (
    <BrowserRouter>
    <NavBar/>
       <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/cart" element={<Cart/>}></Route>
        <Route path="/shop" element={<Shop/>}></Route>
        <Route path="/product/:id" element={<Product/>}></Route>
        <Route path="/filter-data" element={<FilterData/>}></Route>
        <Route path="/select-data" element={<SelectData/>}></Route>
       </Routes>
       <Footer/>
    </BrowserRouter>
  )
}

export default App
