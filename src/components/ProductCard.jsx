import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

function ProductCard({ image, name, price, rating = 4.5 }) {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <img src={image} alt={name} className="w-full h-48 object-contain p-4 bg-gray-100" />
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
        <div className="flex items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={18}
              className={i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">({rating})</span>
        </div>
        <p className="text-2xl font-bold text-primary mb-4">Rp {price.toLocaleString('id-ID')}</p>
        <button className="w-full bg-accent text-white py-2 rounded-md hover:bg-purple-700 transition-colors duration-300">
          Lihat Detail
        </button>
      </div>
    </motion.div>
  )
}

export default ProductCard