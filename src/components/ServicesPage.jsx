// src/pages/ServicesPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Clock, Package, Check } from 'lucide-react'

function ServicesPage() {
  const services = [
    {
      icon: <Clock size={48} className="text-accent mb-4" />,
      title: 'Koleksi Jam Tangan Premium',
      description: 'Kami menawarkan beragam jam tangan dari merek-merek ternama, mulai dari jam tangan mewah, jam tangan fashion, hingga smartwatch canggih. Setiap produk dijamin keaslian dan kualitasnya.'
    },
    {
      icon: <Package size={48} className="text-accent mb-4" />,
      title: 'Layanan Purna Jual',
      description: 'Kepuasan pelanggan adalah prioritas kami. Kami menyediakan layanan purna jual yang komprehensif, termasuk garansi produk dan bantuan teknis untuk memastikan jam tangan Anda berfungsi optimal.'
    },
    {
      icon: <Check size={48} className="text-accent mb-4" />,
      title: 'Konsultasi Ahli',
      description: 'Tim ahli kami siap membantu Anda memilih jam tangan yang paling sesuai dengan gaya, kebutuhan, dan anggaran Anda. Dapatkan saran personal untuk investasi waktu terbaik Anda.'
    },
  ]

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen">
      <motion.h1
        className="text-5xl font-bold text-center text-primary mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Layanan Kami
      </motion.h1>

      <motion.p
        className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-16 leading-relaxed"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Di Jam Ahza, kami tidak hanya menjual jam tangan, tetapi juga menyediakan pengalaman lengkap yang mendukung kecintaan Anda terhadap waktu. Berikut adalah layanan unggulan yang kami tawarkan:
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white p-8 rounded-lg shadow-lg text-center border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            {service.icon}
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-20 text-center bg-primary text-white p-10 rounded-lg shadow-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <h2 className="text-3xl font-bold mb-4">Siap untuk Pengalaman Jam Tangan Terbaik?</h2>
        <p className="text-lg mb-6 opacity-90">
          Jelajahi koleksi kami atau hubungi tim kami untuk konsultasi lebih lanjut. Kami siap melayani Anda!
        </p>
        <Link
          to="/contact"
          className="inline-block bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-700 transition-all duration-300 shadow-md"
        >
          Hubungi Kami Sekarang
        </Link>
      </motion.div>
    </div>
  )
}

export default ServicesPage