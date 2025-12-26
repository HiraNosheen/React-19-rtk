import Header from "./web/header.jsx"
import Product from "./web/product.jsx"
import CartList from "./web/cartList.jsx"
import './App.css'

import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useDispatch } from "react-redux"
import { removeAllItem } from "./redux/slice.js";

function App() {

  const dispatch = useDispatch();
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>

          <Route path="/" element={<Product />}  ></Route>
          <Route path="/cart" element={<CartList />}  ></Route>

        </Routes>
        {/*  <div className="button">
        <h1 className="heading" >React Redux Tool Kit </h1>
        <button onClick={()=>dispatch(removeAllItem())} className="btn" >Clear Cart </button> 
      </div>*/}
      </BrowserRouter>
    </div>
  ) 

}
export default App 