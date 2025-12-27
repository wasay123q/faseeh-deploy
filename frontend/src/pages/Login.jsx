import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { FaSignInAlt, FaUser, FaLock, FaPen, FaBook, FaHeart, FaLightbulb, FaRocket, FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [formData, setFormData] = useState({
    emailOrUsername: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    console.log('=== Login Form Submit ===');
    console.log('Form Data:', formData);
    
    // Validation
    if (!formData.emailOrUsername.trim()) {
      setError('Please enter your email or username');
      return;
    }
    
    if (!formData.password) {
      setError('Please enter your password');
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setLoading(true);
    
    try {
      console.log('Calling login function...');
      const result = await login(formData);
      console.log('Login successful, result:', result);
      // Navigation will happen automatically via useEffect when user state updates
    } catch (error) {
      console.error('Login error caught:', error);
      console.error('Error response:', error.response);
      const errorMsg = error.response?.data?.message || 'Login failed. Please check your credentials.';
      
      console.log('Setting error message:', errorMsg);
      
      // More specific error messages
      if (errorMsg.includes('wrong password')) {
        setError('Incorrect password. Please try again or reset your password.');
      } else if (errorMsg.includes('user not found')) {
        setError('No account found with this email or username. Please register first.');
      } else if (errorMsg.includes('Invalid credentials')) {
        setError('Invalid email/username or password. Please check and try again.');
      } else {
        setError(errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          
          {/* Combined Card */}
          <div className="card animate-fade-in-up overflow-hidden">
            <div className="grid lg:grid-cols-2">
              
              {/* Left Side - Modern Illustration */}
              <div className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-12 flex flex-col items-center justify-center overflow-hidden min-h-[600px]">
                
                {/* Animated Background Elements */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-20 left-10 w-40 h-40 bg-white rounded-full animate-blob"></div>
                  <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-300 rounded-full animate-blob animation-delay-2000"></div>
                  <div className="absolute top-1/2 left-1/3 w-36 h-36 bg-pink-300 rounded-full animate-blob animation-delay-4000"></div>
                </div>

                {/* Main Content */}
                <div className="relative z-10 text-center">
                  
                  {/* Logo/Brand */}
                  <div className="mb-8 animate-scale-in">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-3xl shadow-2xl mb-4 transform hover:rotate-12 transition-transform duration-500">
                      <span className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        CB
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg animate-fade-in-down">
                    Clean Blog
                  </h1>
                  <p className="text-xl text-white/90 mb-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                    Write. Share. Inspire.
                  </p>

                  {/* Floating Icon Cards */}
                  <div className="grid grid-cols-2 gap-6 max-w-sm mx-auto mb-12">
                    
                    {/* Card 1 */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl animate-fade-in-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.3s'}}>
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaPen className="text-2xl text-white" />
                      </div>
                      <p className="text-white font-semibold text-sm">Create Posts</p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl animate-fade-in-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.4s'}}>
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaBook className="text-2xl text-white" />
                      </div>
                      <p className="text-white font-semibold text-sm">Read Stories</p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl animate-fade-in-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.5s'}}>
                      <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaHeart className="text-2xl text-white" />
                      </div>
                      <p className="text-white font-semibold text-sm">Save Favorites</p>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl animate-fade-in-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.6s'}}>
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaRocket className="text-2xl text-white" />
                      </div>
                      <p className="text-white font-semibold text-sm">Get Inspired</p>
                    </div>

                  </div>

                  {/* Stats/Info */}
                  <div className="flex justify-center gap-8 text-white animate-fade-in" style={{animationDelay: '0.7s'}}>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">1000+</div>
                      <div className="text-sm text-white/80">Posts</div>
                    </div>
                    <div className="w-px bg-white/30"></div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">500+</div>
                      <div className="text-sm text-white/80">Writers</div>
                    </div>
                    <div className="w-px bg-white/30"></div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">5000+</div>
                      <div className="text-sm text-white/80">Readers</div>
                    </div>
                  </div>
                </div>

                {/* Decorative Shapes */}
                <div className="absolute top-10 right-10 w-16 h-16 border-4 border-white/30 rounded-lg transform rotate-12 animate-float"></div>
                <div className="absolute bottom-10 left-10 w-12 h-12 border-4 border-white/30 rounded-full animate-float animation-delay-2000"></div>
                <div className="absolute top-1/3 left-8 w-8 h-8 bg-yellow-300 rounded-lg transform rotate-45 animate-float animation-delay-4000"></div>
              </div>

              {/* Right Side - Login Form */}
              <div className="card-content p-8 md:p-10 lg:p-12 bg-white">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Welcome Back!
                  </h2>
                  <p className="text-gray-600">Sign in to continue your journey</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Error Message */}
                  {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-fade-in-up">
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm text-red-700 font-medium">{error}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Email/Username Input */}
                  <div className="relative">
                    <div className="absolute left-4 top-[2.65rem] text-gray-400 z-10">
                      <FaUser />
                    </div>
                    <Input
                      label="Email or Username"
                      name="emailOrUsername"
                      value={formData.emailOrUsername}
                      onChange={handleChange}
                      placeholder="Enter your email or username"
                      required
                      style={{ paddingLeft: '3rem' }}
                    />
                  </div>

                  {/* Password Input */}
                  <div className="relative">
                    <div className="absolute left-4 top-[2.65rem] text-gray-400 z-10">
                      <FaLock />
                    </div>
                    <Input
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                      style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-[2.65rem] text-gray-400 hover:text-gray-600 transition-colors z-10"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-indigo-600 rounded" />
                      <span className="text-gray-600">Remember me</span>
                    </label>
                    <a href="#" className="text-indigo-600 hover:text-purple-600 font-semibold transition-colors">
                      Forgot password?
                    </a>
                  </div>

                  {/* 3D Login Button */}
                  <button 
                    type="submit"
                    disabled={loading}
                    className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-2xl shadow-indigo-500/40 hover:shadow-3xl hover:shadow-indigo-500/60 transition-all duration-500 transform hover:-translate-y-2 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    style={{
                      boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4), 0 8px 10px -6px rgba(99, 102, 241, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <span className="relative z-10 tracking-wide">{loading ? 'Logging in...' : 'Login'}</span>
                    <FaSignInAlt className="relative z-10 transform transition-all duration-500 group-hover:translate-x-2 group-hover:scale-110" />
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                  </button>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="px-4 bg-white text-sm text-gray-500">New here?</span>
                    </div>
                  </div>

                  {/* Register Link */}
                  <p className="text-center text-gray-600">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-indigo-600 font-bold hover:text-purple-600 transition-colors hover:underline">
                      Create one now
                    </Link>
                  </p>
                </form>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;