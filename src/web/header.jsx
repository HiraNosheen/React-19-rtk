import { Link } from 'react-router-dom';

import Cart from './cart'

const Header=()=>{
return(
    <header>
    <div className="logo">MyShop</div>

    <nav>
        <Link to="/" >Home</Link>
        <a href="#">Products</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
    </nav>
    <Cart/>
</header>
)
}
export default Header;