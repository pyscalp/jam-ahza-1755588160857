import React from 'react'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-secondary text-white py-8 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="text-accent" size={24} /> Jam Ahza
          </h3>
          <p className="text-gray-300">
            Jam Ahza adalah destinasi utama Anda untuk jam tangan berkualitas tinggi. Kami berkomitmen untuk menyediakan produk terbaik dengan layanan pelanggan yang tak tertandingi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-accent transition-colors duration-300">Home</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-accent transition-colors duration-300">Galeri</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-4">Hubungi Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Mail size={20} className="text-accent" />
              <a href="mailto:info@jamahza.com" className="hover:text-accent transition-colors duration-300">info@jamahza.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={20} className="text-accent" />
              <a href="tel:+6281234567890" className="hover:text-accent transition-colors duration-300">+62 812-3456-7890</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={20} className="text-accent" />
              Jl. Contoh No. 123, Jakarta, Indonesia
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
        &copy; {new Date().getFullYear()} Jam Ahza. Hak Cipta Dilindungi.
      </div>
    </footer>
  )
}

export default Footer