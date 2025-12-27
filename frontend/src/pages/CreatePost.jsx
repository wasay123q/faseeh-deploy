import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePosts } from '../hooks/usePosts';
import { useAuth } from '../hooks/useAuth';
import PostForm from '../components/posts/PostForm';
import { toast } from 'react-toastify';
import { FaPen, FaImage, FaBook, FaRocket } from 'react-icons/fa';

const CreatePost = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createPost, loading } = usePosts();

  const handleSubmit = async (formData) => {
    try {
      console.log('User:', user);
      console.log('Form data:', formData);
      console.log('Token in localStorage:', localStorage.getItem('token'));
      
      const post = await createPost(formData);
      console.log('Post created successfully:', post);
      
      // Check if post has _id before navigating
      if (post && post._id) {
        navigate(`/posts/${post._id}`);
      } else {
        console.warn('Post created but no _id found:', post);
        navigate('/'); // Navigate to home instead
      }
    } catch (error) {
      console.error('Error creating post:', error);
      console.error('Error details:', error.response?.data);
      toast.error('Failed to create post. Please try again.');
    }
  };

  // Check if user is logged in
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="card max-w-md animate-fade-in-up">
          <div className="card-content p-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-scale-in">
              <FaPen className="text-3xl text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Please Login First
            </h1>
            <p className="text-gray-600 mb-6">You need to be logged in to create posts.</p>
            <div className="flex gap-4">
              <button 
                onClick={() => navigate('/login')}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-1"
              >
                Go to Login
              </button>
              <button 
                onClick={() => navigate('/register')}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl font-bold hover:from-pink-600 hover:to-rose-700 transition-all shadow-lg shadow-pink-500/40 hover:shadow-xl hover:shadow-pink-500/50 transform hover:-translate-y-1"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D Effect */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-24 md:py-32 overflow-hidden">
        
        {/* Animated 3D Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-96 h-96 bg-purple-200 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        {/* Decorative Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-32 h-32 border-4 border-white/20 rounded-lg rotate-12 animate-float"></div>
          <div className="absolute bottom-32 right-1/4 w-24 h-24 border-4 border-white/20 rounded-full animate-float animation-delay-2000"></div>
          <div className="absolute top-1/2 right-12 w-16 h-16 bg-white/10 rounded-lg rotate-45 animate-float animation-delay-4000"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6 animate-scale-in">
              <FaPen className="text-4xl text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 animate-fade-in-down bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-white drop-shadow-2xl">
              Create New Post
            </h1>
            <p className="text-xl md:text-3xl text-purple-50 mb-6 animate-fade-in-down font-semibold tracking-wide" style={{animationDelay: '0.2s'}}>
              Share your thoughts with the world
            </p>
            <p className="text-base md:text-xl text-purple-100/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up font-light" style={{animationDelay: '0.4s'}}>
              Welcome, <span className="font-bold">{user.username}</span>! Start writing your amazing story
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

      {/* Content Section */}
      <div className="bg-gradient-to-b from-gray-50 via-white to-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          
          {/* Tips Section */}
          <div className="max-w-5xl mx-auto mb-12">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              
              {/* Tip 1 */}
              <div className="card group hover:scale-105 transition-transform duration-300 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                <div className="card-content p-6 text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/40 group-hover:shadow-xl group-hover:shadow-indigo-500/60 transition-all">
                    <FaPen className="text-2xl text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Write Freely</h3>
                  <p className="text-gray-600 text-sm">Express your ideas without limits</p>
                </div>
              </div>

              {/* Tip 2 */}
              <div className="card group hover:scale-105 transition-transform duration-300 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                <div className="card-content p-6 text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/40 group-hover:shadow-xl group-hover:shadow-purple-500/60 transition-all">
                    <FaImage className="text-2xl text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Add Images</h3>
                  <p className="text-gray-600 text-sm">Make your post visually appealing</p>
                </div>
              </div>

              {/* Tip 3 */}
              <div className="card group hover:scale-105 transition-transform duration-300 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                <div className="card-content p-6 text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-pink-500/40 group-hover:shadow-xl group-hover:shadow-pink-500/60 transition-all">
                    <FaRocket className="text-2xl text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Publish</h3>
                  <p className="text-gray-600 text-sm">Share your story with everyone</p>
                </div>
              </div>

            </div>
          </div>

          {/* Form Section */}
          <div className="max-w-4xl mx-auto">
            <div className="card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <div className="card-content p-8 md:p-10">
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent mb-3">
                    Write Your Story
                  </h2>
                  <p className="text-gray-600">Fill in the details below to create your post</p>
                </div>
                
                <PostForm onSubmit={handleSubmit} loading={loading} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreatePost;