import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
        <motion.div
          className="md:w-1/2 text-center md:text-left mb-10 md:mb-0"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            Waktu Adalah Emas, <br /> Jam Ahza Adalah Penjaga Anda
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            Temukan koleksi jam tangan terbaik yang memadukan keindahan, presisi, dan inovasi. Setiap detik berharga, biarkan Jam Ahza menemaninya.
          </p>
          <Link
            to="/gallery"
            className="inline-block bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-700 transition-all duration-300 shadow-lg"
          >
            Jelajahi Koleksi Kami
          </Link>
        </motion.div>
        <motion.div
          className="md:w-1/2 flex justify-center md:justify-end"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <img
            src="/images/hero_watch.svg"
            alt="Jam Tangan Mewah"
            className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto animate-pulse-slow"
          />
        </motion.div>
      </div>
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.03);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s infinite ease-in-out;
        }
      `}</style>
    </div>
  )
}

export default Hero