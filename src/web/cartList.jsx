import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from 'react'
import { removeItem,removeAllItem } from "../redux/slice";
import { useNavigate } from "react-router-dom";
const CartList = () => {

    const dispatch = useDispatch();
    const navigate= useNavigate();
    const cartSelector = useSelector((state) => state.cart.items);
    const [cartItems, setCartItems] = useState(cartSelector)

    useEffect(() => {
        setCartItems(cartSelector)
    }, [cartSelector])

    const manageQuantity = (id, q) => {
        let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
        const cartTempItems = cartItems.map((item) => {
            return item.id == id ?
                { ...item, quantity } : item;
        })
        setCartItems(cartTempItems);
    }


    const handlePlaceHolder=()=>{
        localStorage.clear();
        dispatch(removeAllItem());
        alert('Order Placed')
        navigate('/');
    }

    return (
        <div className="cart-container" >

            <div className="class-header">
                <h1> Cart Listing</h1>
                <span>{cartItems.length} items</span>
            </div>

            {
                cartItems.length > 0 ? cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                        <div className="item-info">
                            <img src={item.thumbnail} alt="loading..." />

                            <div className="item-detail">
                                <h4>{item.title}</h4>
                                <h4>{item.brand}</h4>
                            </div>
                        </div>
                        <div className="item-actions">
                            <div className="item">

                                <input className="qty-input" onChange={(e) => manageQuantity(item.id, e.target.value)} style={{ margin: '10px' }} type="number" value={item.quantity ? item.quantity : 1} placeholder="Enter Quantity" />
                                <span className="price" >${(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}</span>

                                <div>
                                    <button onClick={() => dispatch(removeItem(item))} className="btn-remove" >Remove</button>
                                </div>
                            </div>

                        </div>
                    </div>

                )) : null
            }

            <div className="cart-footer" >
                <button  onClick={handlePlaceHolder} className="btn"  >Place Order</button>
                Total: ${(cartItems.reduce((sum, item) => item.quantity ? sum + item.price * item.quantity : sum + item.price, 0)).toFixed(2)}
            </div>

        </div>
    )
}

export default CartList;