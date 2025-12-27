import { motion } from 'framer-motion';

const About = () => {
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
              About Me
            </h1>
            <p className="text-xl md:text-3xl text-blue-50 mb-6 animate-fade-in-down font-semibold tracking-wide" style={{animationDelay: '0.2s'}}>
              This is what I do.
            </p>
            <p className="text-base md:text-xl text-blue-100/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up font-light" style={{animationDelay: '0.4s'}}>
              Passionate about creating amazing content and sharing knowledge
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

      {/* Content Section with 3D Cards */}
      <div className="bg-gradient-to-b from-gray-50 via-white to-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          
          {/* Story Section */}
          <div className="mb-16 animate-fade-in-up">
            <div className="card p-8 md:p-12">
              <div className="card-content">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Our Story
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  Welcome to Clean Blog! This is a modern blogging platform built with the MERN stack 
                  (MongoDB, Express.js, React, and Node.js). Our mission is to provide a clean, 
                  distraction-free environment for sharing ideas and stories.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Clean Blog was created with the vision of making blogging simple and elegant. 
                  We believe that great content deserves a beautiful presentation, free from 
                  unnecessary clutter and distractions.
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Features
              </h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature Card 1 */}
              <div className="card group hover:scale-105 transition-transform duration-300">
                <div className="card-content">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/40 group-hover:shadow-xl group-hover:shadow-indigo-500/60 transition-all">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Create & Publish</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Create and publish blog posts with rich text and images
                  </p>
                </div>
              </div>

              {/* Feature Card 2 */}
              <div className="card group hover:scale-105 transition-transform duration-300">
                <div className="card-content">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/40 group-hover:shadow-xl group-hover:shadow-purple-500/60 transition-all">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">User Authentication</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Secure user authentication and profile management
                  </p>
                </div>
              </div>

              {/* Feature Card 3 */}
              <div className="card group hover:scale-105 transition-transform duration-300">
                <div className="card-content">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-pink-500/40 group-hover:shadow-xl group-hover:shadow-pink-500/60 transition-all">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Personal Notes</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Add personal notes to any blog post for later reference
                  </p>
                </div>
              </div>

              {/* Feature Card 4 */}
              <div className="card group hover:scale-105 transition-transform duration-300">
                <div className="card-content">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/40 group-hover:shadow-xl group-hover:shadow-emerald-500/60 transition-all">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Responsive Design</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Beautiful and responsive design for all devices
                  </p>
                </div>
              </div>

              {/* Feature Card 5 */}
              <div className="card group hover:scale-105 transition-transform duration-300">
                <div className="card-content">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/40 group-hover:shadow-xl group-hover:shadow-blue-500/60 transition-all">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Image Upload</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Upload and manage images with cloud hosting integration
                  </p>
                </div>
              </div>

              {/* Feature Card 6 */}
              <div className="card group hover:scale-105 transition-transform duration-300">
                <div className="card-content">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/40 group-hover:shadow-xl group-hover:shadow-orange-500/60 transition-all">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Modern UI</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Clean and modern user interface with smooth animations
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Get in Touch Section */}
          <div className="animate-fade-in-up">
            <div className="card p-8 md:p-12 bg-gradient-to-br from-indigo-50 to-purple-50">
              <div className="card-content text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Get in Touch
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg mb-8 max-w-2xl mx-auto">
                  Have questions or feedback? We'd love to hear from you! 
                  Feel free to reach out through our contact page.
                </p>
                <a 
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-2xl shadow-indigo-500/40 hover:shadow-3xl hover:shadow-indigo-500/60 transition-all duration-500 transform hover:-translate-y-2"
                  style={{
                    boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4), 0 8px 10px -6px rgba(99, 102, 241, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <span>Contact Us</span>
                  <svg className="w-5 h-5 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;