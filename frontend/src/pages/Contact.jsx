import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { toast } from 'react-toastify';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setLoading(true);
    // Simulate sending
    setTimeout(() => {
      toast.success('Message sent! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setErrors({});
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D Effect - Matching Home */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-24 md:py-32 overflow-hidden">
        
        {/* Animated 3D Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-yellow-200 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        {/* Decorative Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-32 h-32 border-4 border-white/20 rounded-lg rotate-12 animate-float"></div>
          <div className="absolute bottom-32 right-1/4 w-24 h-24 border-4 border-white/20 rounded-full animate-float animation-delay-2000"></div>
          <div className="absolute top-1/2 right-12 w-16 h-16 bg-white/10 rounded-lg rotate-45 animate-float animation-delay-4000"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 animate-fade-in-down bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white drop-shadow-2xl">
              Contact Me
            </h1>
            <p className="text-xl md:text-3xl text-blue-50 mb-6 animate-fade-in-down font-semibold tracking-wide" style={{animationDelay: '0.2s'}}>
              Have questions? I have answers.
            </p>
            <p className="text-base md:text-xl text-blue-100/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up font-light" style={{animationDelay: '0.4s'}}>
              Get in touch and let's start a conversation
            </p>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="currentColor" className="text-gray-50"/>
          </svg>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-b from-gray-50 via-white to-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          
          {/* Intro Text */}
          <div className="text-center mb-12 animate-fade-in-down">
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Want to get in touch? Fill out the form below to send me a message and I will get back 
              to you as soon as possible!
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Card - Combined Email, Phone & Location */}
            <div className="lg:col-span-1">
              <div className="card group hover:scale-105 transition-transform duration-300">
                <div className="card-content p-6 space-y-5">
                  <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Contact Information
                  </h3>
                  
                  {/* Email Section */}
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/40 group-hover:shadow-xl group-hover:shadow-indigo-500/60 transition-all flex-shrink-0">
                      <FaEnvelope className="text-lg text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 mb-1">Email</h4>
                      <p className="text-gray-600 text-xs">hello@cleanblog.com</p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

                  {/* Phone Section */}
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/40 group-hover:shadow-xl group-hover:shadow-purple-500/60 transition-all flex-shrink-0">
                      <FaPhone className="text-lg text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 mb-1">Phone</h4>
                      <p className="text-gray-600 text-xs">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

                  {/* Location Section */}
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/40 group-hover:shadow-xl group-hover:shadow-pink-500/60 transition-all flex-shrink-0">
                      <FaMapMarkerAlt className="text-lg text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 mb-1">Location</h4>
                      <p className="text-gray-600 text-xs">123 Blog Street, Web City</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card animate-fade-in-up">
                <div className="card-content p-8 md:p-10">
                  <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Send us a Message
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                      label="Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />

                    <Input
                      label="Email Address"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                    />

                    <Input
                      label="Phone Number"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(123) 456-7890"
                    />

                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-2 text-gray-700">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Enter your message here..."
                        required
                        rows="6"
                        className="input-field resize-none"
                      />
                    </div>

                    {/* 3D Submit Button */}
                    <button 
                      type="submit"
                      className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-2xl shadow-indigo-500/40 hover:shadow-3xl hover:shadow-indigo-500/60 transition-all duration-500 transform hover:-translate-y-2 active:translate-y-0"
                      style={{
                        boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4), 0 8px 10px -6px rgba(99, 102, 241, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                      }}
                    >
                      <span className="relative z-10 tracking-wide">Send Message</span>
                      <FaPaperPlane className="relative z-10 transform transition-all duration-500 group-hover:translate-x-2 group-hover:scale-110" />
                      
                      {/* Animated Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                      
                      {/* Inner Glow */}
                      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                           style={{
                             boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.2)'
                           }}>
                      </div>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Map/Additional Info Section */}
          <div className="animate-fade-in-up">
            <div className="card bg-gradient-to-br from-indigo-50 to-purple-50">
              <div className="card-content p-8 md:p-10 text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  We're Here to Help
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg max-w-3xl mx-auto">
                  Whether you have a question about features, need technical support, or just want to chat about blogging, 
                  our team is ready to answer all your questions. We typically respond within 24 hours.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;