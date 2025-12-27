import { FaTwitter, FaFacebook, FaGithub, FaHeart, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 md:px-8 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <div className="space-y-6">
              <h3 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 drop-shadow-sm">
                Clean Blog
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                A modern blogging platform built with MERN stack. Share your thoughts, stories, and ideas with the world.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40"
                >
                  <FaTwitter className="text-xl text-white" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 rounded-xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40"
                >
                  <FaFacebook className="text-xl text-white" />
                </a>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 rounded-xl flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1 shadow-lg shadow-gray-700/30 hover:shadow-xl hover:shadow-gray-700/40"
                >
                  <FaGithub className="text-xl text-white" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:w-3 transition-all"></span>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:w-3 transition-all"></span>
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:w-3 transition-all"></span>
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/create-post" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:w-3 transition-all"></span>
                    Create Post
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:w-3 transition-all"></span>
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:w-3 transition-all"></span>
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:w-3 transition-all"></span>
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-indigo-400 transition-all inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:w-3 transition-all"></span>
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white">Get In Touch</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-300">
                  <FaEnvelope className="text-indigo-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">hello@cleanblog.com</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300">
                  <FaPhone className="text-indigo-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300">
                  <FaMapMarkerAlt className="text-indigo-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">123 Blog Street, Web City, Internet 12345</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50">
          <div className="container mx-auto px-4 md:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm flex items-center gap-2">
                © {new Date().getFullYear()} Clean Blog. Made with 
                <FaHeart className="text-red-500 animate-pulse inline-block mx-1" /> 
                by MERN Developers
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <a href="#" className="hover:text-indigo-400 transition-colors">Privacy</a>
                <span className="text-gray-600">•</span>
                <a href="#" className="hover:text-indigo-400 transition-colors">Terms</a>
                <span className="text-gray-600">•</span>
                <a href="#" className="hover:text-indigo-400 transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;