// src/pages/HomePage.jsx
import React from 'react'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function HomePage() {
  const featuredProducts = [
    { id: 1, name: 'Jam Tangan Klasik Elegance', image: '/images/watch1.svg', price: 1500000 },
    { id: 2, name: 'Smartwatch Futuristik X', image: '/images/watch2.svg', price: 2800000 },
    { id: 3, name: 'Jam Tangan Sporty Pro', image: '/images/watch3.svg', price: 1200000 },
  ]

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="container mx-auto px-4 py-16">
        <motion.h2
          className="text-4xl font-bold text-center text-primary mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Produk Unggulan Kami
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link
            to="/gallery"
            className="inline-block bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-md"
          >
            Lihat Semua Koleksi
          </Link>
        </motion.div>
      </section>

      <section className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Mengapa Memilih Jam Ahza?
          </motion.h2>
          <motion.p
            className="text-lg max-w-3xl mx-auto mb-8 opacity-90"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            Kami percaya bahwa jam tangan bukan hanya penunjuk waktu, tetapi juga cerminan gaya dan kepribadian Anda. Di Jam Ahza, kami menawarkan:
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="p-6 bg-primary rounded-lg shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <h3 className="text-2xl font-semibold mb-3">Kualitas Premium</h3>
              <p className="text-gray-200">Setiap jam tangan dipilih dengan cermat untuk memastikan kualitas dan daya tahan terbaik.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-primary rounded-lg shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              <h3 className="text-2xl font-semibold mb-3">Desain Eksklusif</h3>
              <p className="text-gray-200">Temukan desain unik yang tidak akan Anda temukan di tempat lain, dari klasik hingga modern.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-primary rounded-lg shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.6 }}
            >
              <h3 className="text-2xl font-semibold mb-3">Layanan Pelanggan</h3>
              <p className="text-gray-200">Tim kami siap membantu Anda menemukan jam tangan yang sempurna dan memberikan dukungan purna jual.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage