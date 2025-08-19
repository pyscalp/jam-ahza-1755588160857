// src/pages/AboutPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { User, Clock, Check } from 'lucide-react'

function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 min-h-screen">
      <motion.h1
        className="text-5xl font-bold text-center text-primary mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Tentang Jam Ahza
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="/images/about_us.svg"
            alt="Tentang Jam Ahza"
            className="w-full h-auto rounded-lg shadow-xl"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-6">Kisah Kami</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Berawal dari kecintaan mendalam terhadap seni pembuatan jam dan apresiasi terhadap waktu, Jam Ahza didirikan pada tahun 20XX. Kami memulai perjalanan ini dengan visi untuk menyediakan jam tangan berkualitas tinggi yang tidak hanya berfungsi sebagai penunjuk waktu, tetapi juga sebagai warisan yang dapat diwariskan dari generasi ke generasi.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Setiap koleksi di Jam Ahza dipilih dengan cermat, memastikan bahwa setiap jam tangan memenuhi standar presisi, keindahan, dan daya tahan yang ketat. Kami percaya bahwa setiap detik adalah berharga, dan jam tangan Anda harus mencerminkan nilai tersebut.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="mt-20 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-primary mb-8">Visi & Misi Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md border border-primary/20">
            <Clock size={48} className="text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Visi</h3>
            <p className="text-gray-600">
              Menjadi destinasi utama bagi para pecinta jam tangan yang mencari kombinasi sempurna antara keindahan, presisi, dan nilai abadi.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md border border-secondary/20">
            <Check size={48} className="text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Misi</h3>
            <ul className="text-gray-600 list-disc list-inside text-left">
              <li>Menyediakan koleksi jam tangan premium dari merek-merek terkemuka.</li>
              <li>Menjamin kualitas dan keaslian setiap produk yang kami jual.</li>
              <li>Memberikan pengalaman belanja yang luar biasa dengan layanan pelanggan yang responsif.</li>
              <li>Membangun komunitas pecinta jam tangan yang berpengetahuan dan bersemangat.</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default AboutPage