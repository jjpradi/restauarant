import {IoCartSharp} from 'react-icons/io5'
import './index.css'
import CartContext from '../../context/CartContext'

const Header = props => (
  <CartContext.Consumer>
    {value => {
      const {count} = value

      return (
        <nav className="header">
          <h1>{props.restaurantName}</h1>

          <div>
            <p className="cart">My Orders</p>

            <div>
              <IoCartSharp size={30} />
              <p>{count}</p>
            </div>
          </div>
        </nav>
      )
    }}
  </CartContext.Consumer>
)

export default Header
