import './App.css'
import {Route, BrowserRouter} from 'react-router-dom'
import CartContext from './context/CartContext'
import Restaurant from './component/Restaurant'
//write your code here
import {Component} from 'react'
class App extends Component {
  
  state = {count: 0}

  increaseTotalCount = () => {
    this.setState(prevState => ({
      count: prevState.count + 1,
    }))
  }

  decreaseTotalCount = () => {
    this.setState(prevState => ({
      count: prevState.count - 1,
    }))
  }

  render() {
    const {count} = this.state
    return (
      <CartContext.Provider
        value={{
          count,
          increaseTotalCount: this.increaseTotalCount,
          decreaseTotalCount: this.decreaseTotalCount,
        }}
      >
        (
        <BrowserRouter>
          <Route path="/" component={Restaurant} />
        </BrowserRouter>
        )
      </CartContext.Provider>
    )
  }
}
export default App
