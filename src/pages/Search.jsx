import { useState, useEffect } from 'react'
import RestaurantCard from '../components/RestaurantCard'

function Search() {
  const [searchQuery, setSearchQuery] = useState('')
  const [restaurants, setRestaurants] = useState([])
  const [filteredRestaurants, setFilteredRestaurants] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/Restaurant.json')
      .then(response => response.json())
      .then(data => {
        setRestaurants(data)
        setFilteredRestaurants(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading restaurants:', error)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredRestaurants(restaurants)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = restaurants.filter(restaurant => {
        const { info } = restaurant
        const nameMatch = info.name.toLowerCase().includes(query)
        const cuisineMatch = info.cuisines.some(cuisine => 
          cuisine.toLowerCase().includes(query)
        )
        const areaMatch = info.areaName?.toLowerCase().includes(query)
        return nameMatch || cuisineMatch || areaMatch
      })
      setFilteredRestaurants(filtered)
    }
  }, [searchQuery, restaurants])

  const handleCuisineClick = (cuisine) => {
    setSearchQuery(cuisine)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Search Restaurants</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Search for restaurants or cuisines</label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Pizza', 'Burger', 'Chinese', 'Biryani', 'North Indian', 'South Indian', 'Desserts', 'Beverages'].map((cuisine) => (
              <button
                key={cuisine}
                onClick={() => handleCuisineClick(cuisine)}
                className="bg-orange-100 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-200 transition"
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        {searchQuery && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              Search Results for "{searchQuery}" ({filteredRestaurants.length} found)
            </h2>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl text-gray-600">Loading restaurants...</div>
          </div>
        ) : filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.info.id} restaurant={restaurant} />
            ))}
          </div>
        ) : searchQuery ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-600">
            No restaurants found for "{searchQuery}"
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-600">
            Enter a search term to find restaurants
          </div>
        )}
      </div>
    </div>
  )
}

export default Search
