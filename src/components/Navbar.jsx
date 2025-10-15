import { Link } from 'react-router-dom'
import { ShoppingCart, User } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { getTotalItems } = useCart()

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          FoodDelivery
        </Link>
        
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/restaurants">Restaurants</Link></li>
          <li><Link to="/cart" className="flex gap-1">
            <ShoppingCart size={20} />
            Cart ({getTotalItems()})
          </Link></li>
          <li><Link to="/login" className="flex gap-1">
            <User size={20} />
            Login
          </Link></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
