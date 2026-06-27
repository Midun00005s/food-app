function About() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">About Us</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4">
            FoodWeb was founded in 2020 with a simple mission: to bring delicious, high-quality food 
            to your doorstep. We believe that great food should be accessible to everyone, and we're 
            committed to making that happen.
          </p>
          <p className="text-gray-600">
            Our team of passionate chefs and food lovers work tirelessly to create dishes that not 
            only taste amazing but also bring joy to your everyday life. We source our ingredients 
            from local farms and suppliers to ensure freshness and support our community.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h3 className="font-semibold">Quality First</h3>
                <p className="text-gray-600">We never compromise on the quality of our food</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h3 className="font-semibold">Customer Satisfaction</h3>
                <p className="text-gray-600">Your happiness is our top priority</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h3 className="font-semibold">Sustainability</h3>
                <p className="text-gray-600">We're committed to eco-friendly practices</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h3 className="font-semibold">Community</h3>
                <p className="text-gray-600">We support local farmers and suppliers</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                👨‍🍳
              </div>
              <h3 className="font-semibold">John Smith</h3>
              <p className="text-gray-600 text-sm">Head Chef</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                👩‍💼
              </div>
              <h3 className="font-semibold">Sarah Johnson</h3>
              <p className="text-gray-600 text-sm">Manager</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                🧑‍💼
              </div>
              <h3 className="font-semibold">Mike Williams</h3>
              <p className="text-gray-600 text-sm">Operations Lead</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
