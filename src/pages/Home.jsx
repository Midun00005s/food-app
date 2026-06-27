import { useState, useEffect } from 'react'
import RestaurantCard from '../components/RestaurantCard'

function Home() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/Restaurant.json')
      .then(response => response.json())
      .then(data => {
        setRestaurants(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading restaurants:', error)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl font-bold text-gray-800">Restaurants with online food delivery</h1>
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl text-gray-600">Loading restaurants...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.info.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
