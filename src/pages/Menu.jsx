function Menu() {
  const menuItems = [
    { id: 1, name: 'Margherita Pizza', price: 12.99, category: 'Pizza', emoji: '🍕' },
    { id: 2, name: 'Pepperoni Pizza', price: 14.99, category: 'Pizza', emoji: '🍕' },
    { id: 3, name: 'Classic Burger', price: 9.99, category: 'Burgers', emoji: '🍔' },
    { id: 4, name: 'Cheese Burger', price: 10.99, category: 'Burgers', emoji: '🍔' },
    { id: 5, name: 'Ramen Bowl', price: 11.99, category: 'Noodles', emoji: '🍜' },
    { id: 6, name: 'Pad Thai', price: 13.99, category: 'Noodles', emoji: '🍜' },
    { id: 7, name: 'Caesar Salad', price: 8.99, category: 'Salads', emoji: '🥗' },
    { id: 8, name: 'Greek Salad', price: 9.99, category: 'Salads', emoji: '🥗' },
    { id: 9, name: 'Sushi Roll', price: 15.99, category: 'Japanese', emoji: '🍣' },
    { id: 10, name: 'Sashimi', price: 18.99, category: 'Japanese', emoji: '🍣' },
    { id: 11, name: 'Tacos', price: 7.99, category: 'Mexican', emoji: '🌮' },
    { id: 12, name: 'Burrito', price: 10.99, category: 'Mexican', emoji: '🌯' },
  ]

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Our Menu</h1>
        
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {menuItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="h-48 bg-orange-200 flex items-center justify-center text-6xl">
                {item.emoji}
              </div>
              <div className="p-4">
                <span className="text-xs text-orange-600 font-semibold uppercase">
                  {item.category}
                </span>
                <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                <p className="text-orange-600 font-bold text-xl">${item.price.toFixed(2)}</p>
                <button className="mt-4 w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Menu
