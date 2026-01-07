import React from 'react'

const CartContext = React.createContext({
  count: 0,
  increaseTotalCount: () => {},

  decreaseTotalCount: () => {},
})

export default CartContext
