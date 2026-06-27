function Help() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Help & Support</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h3 className="font-medium mb-2">How do I place an order?</h3>
              <p className="text-gray-600">Browse restaurants, select items, add to cart, and checkout.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-medium mb-2">What are the payment options?</h3>
              <p className="text-gray-600">We accept credit/debit cards, UPI, and cash on delivery.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-medium mb-2">How can I track my order?</h3>
              <p className="text-gray-600">You can track your order in real-time through the app.</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">What if I have issues with my order?</h3>
              <p className="text-gray-600">Contact our support team through the app or call our helpline.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-semibold mb-4">Contact Support</h2>
          <p className="text-gray-600 mb-4">Need more help? Reach out to our support team.</p>
          <button className="bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700 transition">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  )
}

export default Help
