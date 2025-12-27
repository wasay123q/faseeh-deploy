import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { FaUserPlus, FaUser, FaLock, FaEnvelope, FaPen, FaBook, FaHeart, FaRocket, FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
  const navigate = useNavigate();
  const { register, user } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Calculate password strength
    if (name === 'password') {
      let strength = 0;
      if (value.length >= 6) strength++;
      if (value.length >= 10) strength++;
      if (/[a-z]/.test(value) && /[A-Z]/.test(value)) strength++;
      if (/\d/.test(value)) strength++;
      if (/[^a-zA-Z\d]/.test(value)) strength++;
      setPasswordStrength(strength);
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      // Navigation will happen automatically via useEffect when user state updates
    } catch (error) {
      console.error(error);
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
              <div className="relative bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 p-12 flex flex-col items-center justify-center overflow-hidden min-h-[700px]">
                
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
                      <span className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        CB
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg animate-fade-in-down">
                    Join Clean Blog
                  </h1>
                  <p className="text-xl text-white/90 mb-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                    Start Your Writing Journey Today
                  </p>

                  {/* Floating Icon Cards */}
                  <div className="grid grid-cols-2 gap-6 max-w-sm mx-auto mb-12">
                    
                    {/* Card 1 */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl animate-fade-in-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.3s'}}>
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaPen className="text-2xl text-white" />
                      </div>
                      <p className="text-white font-semibold text-sm">Create Posts</p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl animate-fade-in-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.4s'}}>
                      <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaBook className="text-2xl text-white" />
                      </div>
                      <p className="text-white font-semibold text-sm">Read Stories</p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl animate-fade-in-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.5s'}}>
                      <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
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

              {/* Right Side - Register Form */}
              <div className="card-content p-8 md:p-10 lg:p-12 bg-white">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Create Account
                  </h2>
                  <p className="text-gray-600">Join our community of writers today</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Username Input */}
                  <div className="relative">
                    <div className="absolute left-4 top-[2.65rem] text-gray-400 z-10">
                      <FaUser />
                    </div>
                    <Input
                      label="Username"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Choose a username"
                      required
                      error={errors.username}
                      style={{ paddingLeft: '3rem' }}
                    />
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <div className="absolute left-4 top-[2.65rem] text-gray-400 z-10">
                      <FaEnvelope />
                    </div>
                    <Input
                      label="Email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                      error={errors.email}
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
                      placeholder="Create a password (min. 6 characters)"
                      required
                      error={errors.password}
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

                  {/* Confirm Password Input */}
                  <div className="relative">
                    <div className="absolute left-4 top-[2.65rem] text-gray-400 z-10">
                      <FaLock />
                    </div>
                    <Input
                      label="Confirm Password"
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      required
                      error={errors.confirmPassword}
                      style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-[2.65rem] text-gray-400 hover:text-gray-600 transition-colors z-10"
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  {/* 3D Register Button */}
                  <button 
                    type="submit"
                    disabled={loading}
                    className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 w-full bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-2xl shadow-purple-500/40 hover:shadow-3xl hover:shadow-purple-500/60 transition-all duration-500 transform hover:-translate-y-2 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    style={{
                      boxShadow: '0 10px 25px -5px rgba(168, 85, 247, 0.4), 0 8px 10px -6px rgba(168, 85, 247, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <span className="relative z-10 tracking-wide">{loading ? 'Creating account...' : 'Register'}</span>
                    <FaUserPlus className="relative z-10 transform transition-all duration-500 group-hover:translate-x-2 group-hover:scale-110" />
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                  </button>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="px-4 bg-white text-sm text-gray-500">Already have an account?</span>
                    </div>
                  </div>

                  {/* Login Link */}
                  <p className="text-center text-gray-600">
                    Already registered?{' '}
                    <Link to="/login" className="text-purple-600 font-bold hover:text-pink-600 transition-colors hover:underline">
                      Login here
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

export default Register;