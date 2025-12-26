import { useSelector } from "react-redux";
import { Link } from "react-router-dom";


const Cart = () => {
    const cartSelector = useSelector((state) => state.cart.items)
    // console.log(cartSelector)
    return (

        <div className="cart">
            <Link to="/cart" >
                <img src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png" alt="cart" />
                <span className="cart-count">{cartSelector.length}</span>
            </Link >
        </div>
    )
}

export default Cart;