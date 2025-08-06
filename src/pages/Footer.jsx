import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Column 1 - Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold mb-4">MyPortfolio</h2>
          <p className="text-gray-400 text-sm">
            Creating modern, functional, and beautiful web experiences for clients worldwide.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/events-list" className="hover:text-white">Events</Link></li>
            <li><Link to="/projects-list" className="hover:text-white">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3 - Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-300">
            <li>📞 <a href="tel:+252612345678" className="hover:text-white">+252 61 2345678</a></li>
            <li>✉️ <a href="mailto:example@email.com" className="hover:text-white">example@email.com</a></li>
            <li>📍 Mogadishu, Somalia</li>
          </ul>
        </div>

        {/* Column 4 - Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-500 text-2xl">🌐</a>
            <a href="#" className="hover:text-blue-400 text-2xl">🐦</a>
            <a href="#" className="hover:text-pink-500 text-2xl">📸</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} MyPortfolio. All rights reserved.
      </div>
    </footer>
  );
}
