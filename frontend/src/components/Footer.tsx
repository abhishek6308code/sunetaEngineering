import { Building2, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import React from 'react';
import AdminLogin from './AdminLogin';
import AdminSignup from './AdminSignup';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 size={32} className="text-orange-600" strokeWidth={2.5} />
              <span className="text-2xl font-bold">SunitaEngineering</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Building excellence since 1996. Your trusted partner in
              construction.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-orange-600 transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#clients" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Clients
                </a>
              </li>
            <li>
  <Link
    to="/admin/login"
    className="text-gray-400 hover:text-orange-600 transition-colors"
  >
    Admin Login
  </Link>
</li>

<li>
  <Link
    to="/admin/signup"
    className="text-gray-400 hover:text-orange-600 transition-colors"
  >
    Admin Signup
  </Link>
</li>

            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Residential Construction</li>
              <li>Commercial Projects</li>
              <li>Renovations</li>
              <li>Project Management</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123 Construction Avenue</li>
              <li>Naini Prayagraj, CA 90210</li>
              <li> <a href="tel:+9695783366" className="text-decoration-none text-dark" aria-label="Call TaxiCab Service">+91 9695783366</a></li>
              <li> <a href="mailto:sunita@sunitaengineering.com" className="text-decoration-none text-dark" aria-label="Email TaxiCab Service">sunita@sunitaengineering.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} SunitaEngineering Construction. All rights reserved. 2025</p>
        </div>
      </div>
    </footer>
  );
}
