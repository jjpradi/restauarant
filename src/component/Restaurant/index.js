import {Component} from 'react'
import './index.css'
import FoodItem from '../FoodItem'
import Header from '../Header'
class Restaurant extends Component {
  state = {
    foodsList: [],
    categoryList: [],
    restaurantname: '',
    activeTab: 'Salads and Soup',
  }

  componentDidMount() {
    this.getFoods()
  }

  onChangeTab = event => {
    console.log(event)
    console.log(event.id)
    console.log(event.target.id)

    this.setState(
      {
        activeTab: event.target.id,
      },
      this.getFoods,
    )
  }

  getFoods = async () => {
    const options = {
      method: 'GET',
    }

    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )

    const data = await response.json()

    console.log(data)

    const newList = data[0].table_menu_list

    console.log(newList)

    const {activeTab} = this.state

    const filteredList = newList.filter(
      each => each.menu_category === activeTab,
    )
    const restaurantName = data[0].restaurant_name

    console.log(filteredList)

    const foodList = filteredList[0].category_dishes.map(e => ({
      dishName: e.dish_name,

      addonCat: e.addonCat,

      dishCalories: e.dish_calories,

      dishType: e.dish_Type,

      dishCurrency: e.dish_currency,

      dishDescription: e.dish_description,

      dishImage: e.dish_image,

      dishCurrency: e.dish_currency,

      dishPrice: e.dish_price,

      dishAvailabilty: e.dish_availablity,

      count: 0,
    }))

    const filteredCategory = data[0].table_menu_list.map(e => e.menu_category)
    console.log(foodList)

    console.log(filteredCategory)
    this.setState({
      foodsList: foodList,
      categoryList: filteredCategory,
      Restaurant: restaurantName,
    })
  }

  render() {
    const {categoryList, foodsList, restaurantName} = this.state
    return (
      <div>
        <Header restaurantName={restaurantName} />

        <ul className="category-list">
          {categoryList.map(e => (
            <p
              onClick={this.onChangeTab}
              id={e}
              value={e}
              className="category-item"
            >
              {e}
            </p>
          ))}
        </ul>

        <div>
          <ul className="food-list">
            {foodsList.map(e => (
              <FoodItem item={e} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Restaurant
