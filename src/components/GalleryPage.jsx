// src/pages/GalleryPage.jsx
import React from 'react'
import ProductCard from '../components/ProductCard'
import { motion } from 'framer-motion'

function GalleryPage() {
  const allProducts = [
    { id: 1, name: 'Jam Tangan Klasik Elegance', image: '/images/watch1.svg', price: 1500000, rating: 4.5 },
    { id: 2, name: 'Smartwatch Futuristik X', image: '/images/watch2.svg', price: 2800000, rating: 4.8 },
    { id: 3, name: 'Jam Tangan Sporty Pro', image: '/images/watch3.svg', price: 1200000, rating: 4.2 },
    { id: 4, name: 'Jam Tangan Mewah Gold', image: '/images/watch4.svg', price: 5500000, rating: 4.9 },
    { id: 5, name: 'Jam Tangan Minimalis Silver', image: '/images/watch5.svg', price: 950000, rating: 4.0 },
    { id: 6, name: 'Smartwatch Adventure', image: '/images/watch6.svg', price: 3200000, rating: 4.7 },
    { id: 7, name: 'Jam Tangan Chronograph', image: '/images/watch7.svg', price: 2100000, rating: 4.6 },
    { id: 8, name: 'Jam Tangan Wanita Rose Gold', image: '/images/watch8.svg', price: 1800000, rating: 4.3 },
    { id: 9, name: 'Jam Tangan Vintage Leather', image: '/images/watch9.svg', price: 1100000, rating: 4.1 },
  ]

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen">
      <motion.h1
        className="text-5xl font-bold text-center text-primary mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Galeri Koleksi Jam Ahza
      </motion.h1>

      <motion.p
        className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-16 leading-relaxed"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Jelajahi beragam koleksi jam tangan kami yang dipilih dengan cermat. Dari desain klasik yang tak lekang oleh waktu hingga inovasi modern, temukan jam tangan yang sempurna untuk setiap momen dan gaya Anda.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {allProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
          >
            <ProductCard
              image={product.image}
              name={product.name}
              price={product.price}
              rating={product.rating}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-20 text-center bg-secondary text-white p-10 rounded-lg shadow-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
      >
        <h2 className="text-3xl font-bold mb-4">Tidak Menemukan yang Anda Cari?</h2>
        <p className="text-lg mb-6 opacity-90">
          Koleksi kami terus bertambah. Jangan ragu untuk menghubungi kami jika Anda memiliki permintaan khusus atau membutuhkan bantuan.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-700 transition-all duration-300 shadow-md"
        >
          Hubungi Kami
        </Link>
      </motion.div>
    </div>
  )
}

export default GalleryPage