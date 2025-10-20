import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AI</span>
              </div>
              <div>
                <span className="text-lg font-bold text-white">AiThaiMarketPlace</span>
                <span className="text-sm text-gray-400">.xyz</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Thailand's premier AI tools directory and learning platform. Empowering individuals and businesses to thrive in the AI era.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-purple-400 transition-colors">AI Tools Directory</Link></li>
              <li><Link to="/tutorials" className="hover:text-purple-400 transition-colors">Video Tutorials</Link></li>
              <li><Link to="/education" className="hover:text-purple-400 transition-colors">Education Centers</Link></li>
              <li><Link to="/digital-products" className="hover:text-purple-400 transition-colors">Digital Products</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/blog" className="hover:text-purple-400 transition-colors">Blog</Link></li>
              <li><Link to="/guides" className="hover:text-purple-400 transition-colors">Guides</Link></li>
              <li><Link to="/news" className="hover:text-purple-400 transition-colors">AI News</Link></li>
              <li><Link to="/about" className="hover:text-purple-400 transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">info@aithaimarketplace.xyz</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Bangkok, Thailand</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} AiThaiMarketPlace.xyz. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="hover:text-orange-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-orange-400 transition-colors">Terms of Service</Link>
              <Link to="/contact" className="hover:text-orange-400 transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
