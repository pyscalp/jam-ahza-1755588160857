// src/pages/ContactPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 min-h-screen">
      <motion.h1
        className="text-5xl font-bold text-center text-primary mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hubungi Kami
      </motion.h1>

      <motion.p
        className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-16 leading-relaxed"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Kami senang mendengar dari Anda! Apakah Anda memiliki pertanyaan tentang produk kami, membutuhkan bantuan dengan pesanan, atau ingin memberikan umpan balik? Jangan ragu untuk menghubungi kami melalui salah satu metode di bawah ini.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div
          className="bg-white p-8 rounded-lg shadow-lg border border-gray-100"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-6">Informasi Kontak</h2>
          <ul className="space-y-6 text-lg text-gray-700">
            <li className="flex items-center gap-4">
              <Mail size={30} className="text-accent" />
              <div>
                <span className="font-semibold">Email:</span>
                <p><a href="mailto:info@jamahza.com" className="text-blue-600 hover:underline">info@jamahza.com</a></p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={30} className="text-accent" />
              <div>
                <span className="font-semibold">Telepon:</span>
                <p><a href="tel:+6281234567890" className="text-blue-600 hover:underline">+62 812-3456-7890</a></p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <MapPin size={30} className="text-accent" />
              <div>
                <span className="font-semibold">Alamat:</span>
                <p>Jl. Contoh No. 123, Kebayoran Baru, Jakarta Selatan, Indonesia</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <Clock size={30} className="text-accent" />
              <div>
                <span className="font-semibold">Jam Operasional:</span>
                <p>Senin - Jumat: 09:00 - 17:00 WIB</p>
                <p>Sabtu: 09:00 - 14:00 WIB</p>
                <p>Minggu: Tutup</p>
              </div>
            </li>
          </ul>
        </motion.div>

        {/* Contact Form Placeholder */}
        <motion.div
          className="bg-white p-8 rounded-lg shadow-lg border border-gray-100"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-6">Kirim Pesan kepada Kami</h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nama Lengkap</label>
              <input
                type="text"
                id="name"
                name="name"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Nama Anda"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="email@contoh.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">Subjek</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Subjek Pesan Anda"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">Pesan Anda</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Tulis pesan Anda di sini..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-accent text-white font-bold py-3 px-6 rounded-full hover:bg-purple-700 transition-colors duration-300 focus:outline-none focus:shadow-outline w-full"
            >
              Kirim Pesan
            </button>
          </form>
        </motion.div>
      </div>

      <motion.div
        className="mt-20 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <h2 className="text-3xl font-bold text-primary mb-6">Temukan Kami di Peta</h2>
        <div className="aspect-w-16 aspect-h-9 w-full rounded-lg overflow-hidden shadow-xl border border-gray-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.300561578358!2d106.81881791476974!3d-6.22207999549301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4a7a7a7a7%3A0x2e69f3e4a7a7a7a7!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Jam Ahza"
            className="rounded-lg"
          ></iframe>
        </div>
      </motion.div>
    </div>
  )
}

export default ContactPage