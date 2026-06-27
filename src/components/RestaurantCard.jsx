import { useState } from 'react'

function RestaurantCard({ restaurant }) {
  const [imageError, setImageError] = useState(false)
  
  const { info } = restaurant
  const imageUrl = `/images/${info.cloudinaryImageId}.avif`
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer w-72">
      <div className="relative h-40 bg-gray-200">
        {!imageError ? (
          <img
            src={imageUrl}
            alt={info.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-orange-100 text-4xl">
            🍽️
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 truncate">{info.name}</h3>
        <p className="text-gray-600 text-sm mb-2 truncate">
          {info.cuisines.join(', ')}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="bg-green-600 text-white text-xs px-2 py-1 rounded flex items-center">
              ★ {info.avgRatingString}
            </span>
          </div>
          <span className="text-gray-600 text-sm">{info.costForTwo}</span>
        </div>
        <div className="mt-2 text-gray-500 text-xs">
          {info.areaName}
        </div>
      </div>
    </div>
  )
}

export default RestaurantCard
