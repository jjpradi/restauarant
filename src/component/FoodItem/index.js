import './index.css'
import {useState} from 'react'

import CartContext from '../../context/CartContext'

const FoodItem = props => {
  const {item} = props

  const [count, setCount] = useState(item.count)

  return (
    <CartContext.Consumer>
      {value => {
        const {increaseTotalCount, decreaseTotalCount} = value
        console.log(item)

        const increaseCount = () => {
          setCount(prevState => prevState + 1)

          increaseTotalCount()
        }

        const decreaseCount = () => {
          setCount(prevState => prevState - 1)

          decreaseTotalCount()
        }

        const {
          dishName,
          dishCalories,
          dishType,
          dishImage,
          addonCat,
          dishCurrency,
          dishDescription,
        } = item

        const vegOrNon = () => {
          if (dishDescription.toLowerCase().includes('veg' || 'spinach')) {
            return 'veg'
          } else {
            return 'non-veg'
          }
        }

        return (
          <li className="list-item">
            <div className="first-part">
              <div
                className={
                  vegOrNon() === 'veg' ? 'veg-container' : 'non-veg-container'
                }
              >
                <p className={vegOrNon() === 'veg' ? 'veg' : 'non-veg'}></p>
              </div>

              <div>
                <h1>{dishName}</h1>
                <p>{dishCurrency}</p>
                <p>{dishDescription}</p>

                <div className="">
                  <button onClick={decreaseCount}>-</button>
                  {count}
                  <button onClick={increaseCount}>+</button>
                </div>
                {addonCat !== undefined ? (
                  <p>Customizations available</p>
                ) : null}
              </div>
            </div>
            <p>{dishCalories} calories </p>

            <img className="img" src={dishImage} />
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default FoodItem
