import { useDispatch, useSelector } from "react-redux"
import { addItem, removeItem } from "../redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "../redux/productSlice";

const Product = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProducts())
    }, [])

    const productSelector = useSelector((state) => state.products.items)
    console.log(productSelector)

    const cartSelector = useSelector((state) => state.cart.items)

    return (
        <div className="grid">
            {
                productSelector.length && productSelector.map((item) => (
                    <div className="card" key={item.id}>
                        <img src={item.thumbnail} alt="" />
                        <div className="content">
                            <div className="title">{item.title}</div>
                            <div className="rating">{item.rating}</div>
                            <div className="price">${item.price}</div>
                            <div className="brand">{item.brand}</div>

                            {
                                cartSelector.find(cartItem => cartItem.id === item.id) ?
                                    <div onClick={() => dispatch(removeItem(item))} className="btn remove-btn">Remove from Cart</div>
                                    :
                                    <div onClick={() => dispatch(addItem(item))} className="btn">Add to Cart</div>


                            }

                        </div>
                    </div>
                ))
            }



        </div>

    )
}
export default Product