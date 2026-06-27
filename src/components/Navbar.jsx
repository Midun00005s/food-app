import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-3xl">👨‍🍳</div>
            <span className="text-xl font-bold text-orange-600">FoodWeb</span>
          </Link>
          <div className="flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-orange-600 transition font-medium">
              Home
            </Link>
            <Link to="/help" className="text-gray-700 hover:text-orange-600 transition font-medium">
              Help
            </Link>
            <Link to="/search" className="text-gray-700 hover:text-orange-600 transition font-medium">
              Search
            </Link>
            <Link to="/cart" className="text-gray-700 hover:text-orange-600 transition font-medium">
              Cart
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
