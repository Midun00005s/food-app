function Cart() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add items from restaurants to get started</p>
          <button className="bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700 transition">
            Browse Restaurants
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
