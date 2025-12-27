import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import axios from '../api/axios';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaUser, FaEnvelope, FaCalendar, FaBook, FaStickyNote, FaPen, FaEye, FaCamera } from 'react-icons/fa';
import Loader from '../components/common/Loader';
import EditProfileModal from '../components/profile/EditProfileModal';
import { formatDate } from '../utils/formatDate';
import { SERVER_URL } from '../utils/constants';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState(null);

  useEffect(() => {
    fetchProfile();
    fetchNotes();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get('/users/profile');
      setProfile(data);
    } catch (error) {
      toast.error('Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const fetchNotes = async () => {
    try {
      const { data } = await axios.get('/notes/my-notes');
      setNotes(data);
    } catch (error) {
      console.error('Failed to fetch notes');
    }
  };

  const handleDeletePost = async (postId) => {
    setDeleteConfirmation(postId);
  };

  const confirmDelete = async () => {
    const postId = deleteConfirmation;
    setDeleteConfirmation(null);

    try {
      await axios.delete(`/posts/${postId}`);
      toast.success('Post deleted successfully');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  const handleUpdateProfileSuccess = (updatedData) => {
    fetchProfile();
    if (setUser) {
      setUser(prev => ({
        ...prev,
        username: updatedData.username,
        email: updatedData.email,
        profilePhoto: updatedData.profilePhoto
      }));
    }
  };

  if (loading) {
    return <Loader />;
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
            {/* Profile Avatar */}
            <div className="relative inline-block mb-6 animate-scale-in">
              <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center overflow-hidden border-4 border-white/30 shadow-2xl">
                {profile?.user?.profilePhoto ? (
                  <img 
                    src={profile.user.profilePhoto} 
                    alt={profile.user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaUser className="text-5xl text-white" />
                )}
              </div>
              {/* Edit Profile Button - Floating */}
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all border-2 border-white"
                title="Edit Profile"
              >
                <FaCamera className="text-lg" />
              </button>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 animate-fade-in-down bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-white drop-shadow-2xl">
              {profile?.user?.username}
            </h1>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-lg md:text-xl text-purple-50 mb-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-pink-200" />
                <span>{profile?.user?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCalendar className="text-pink-200" />
                <span>Joined {formatDate(profile?.user?.createdAt)}</span>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto mt-8 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl hover:scale-105 transition-transform">
                <FaBook className="text-3xl mb-2 mx-auto text-pink-200" />
                <p className="text-3xl font-bold">{profile?.posts?.length || 0}</p>
                <p className="text-sm text-purple-100">Posts</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl hover:scale-105 transition-transform">
                <FaStickyNote className="text-3xl mb-2 mx-auto text-pink-200" />
                <p className="text-3xl font-bold">{notes.length}</p>
                <p className="text-sm text-purple-100">Notes</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl hover:scale-105 transition-transform col-span-2 md:col-span-1">
                <FaPen className="text-3xl mb-2 mx-auto text-pink-200" />
                <p className="text-3xl font-bold">Active</p>
                <p className="text-sm text-purple-100">Status</p>
              </div>
            </div>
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
          
          {/* Edit Profile Button Section */}
          <div className="max-w-6xl mx-auto mb-8 animate-fade-in-up">
            <div className="flex justify-end">
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-1"
              >
                <FaEdit /> Edit Profile
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="max-w-6xl mx-auto mb-12">
            <div className="card animate-fade-in-up">
              <div className="card-content p-2">
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab('posts')}
                    className={`flex-1 px-6 py-4 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-3 ${
                      activeTab === 'posts'
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/40'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <FaBook className="text-xl" />
                    <span>My Posts</span>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      activeTab === 'posts' 
                        ? 'bg-white/20' 
                        : 'bg-gray-200'
                    }`}>
                      {profile?.posts?.length || 0}
                    </span>
                  </button>
                  <button
                    onClick={() => setActiveTab('notes')}
                    className={`flex-1 px-6 py-4 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-3 ${
                      activeTab === 'notes'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/40'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <FaStickyNote className="text-xl" />
                    <span>My Notes</span>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      activeTab === 'notes' 
                        ? 'bg-white/20' 
                        : 'bg-gray-200'
                    }`}>
                      {notes.length}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Posts Tab */}
          {activeTab === 'posts' && (
            <div className="max-w-6xl mx-auto animate-fade-in-up">
              {profile?.posts?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {profile.posts.map((post, index) => (
                    <div key={post._id} className="card group hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                      {post.image && (
                        <div className="relative overflow-hidden">
                          <img
                            src={post.image.startsWith('http') ? post.image : `${SERVER_URL}${post.image}`}
                            alt={post.title}
                            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      )}
                      <div className="card-content p-6">
                        <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                          <FaCalendar className="text-indigo-500" />
                          <span>{formatDate(post.createdAt)}</span>
                        </div>
                        <div className="flex gap-2">
                          <Link
                            to={`/edit-post/${post._id}`}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-1"
                          >
                            <FaEdit /> Edit
                          </Link>
                          <button
                            onClick={() => handleDeletePost(post._id)}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl font-bold hover:from-red-600 hover:to-rose-700 transition-all shadow-lg shadow-red-500/40 hover:shadow-xl hover:shadow-red-500/50 transform hover:-translate-y-1"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card">
                  <div className="card-content p-12 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FaBook className="text-4xl text-indigo-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      No Posts Yet
                    </h3>
                    <p className="text-gray-600 mb-6">Start sharing your thoughts with the world!</p>
                    <Link 
                      to="/create-post" 
                      className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-1"
                    >
                      <FaPen /> Create Your First Post
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Notes Tab */}
          {activeTab === 'notes' && (
            <div className="max-w-6xl mx-auto animate-fade-in-up">
              {notes.length > 0 ? (
                <div className="space-y-4">
                  {notes.map((note, index) => (
                    <div key={note._id} className="card group hover:scale-[1.02] transition-all duration-300 animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                      <div className="card-content p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <Link
                              to={`/posts/${note.post._id}`}
                              className="inline-flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:from-pink-600 hover:to-rose-600 transition-all mb-3"
                            >
                              <FaBook className="text-purple-500" />
                              {note.post?.title}
                            </Link>
                            <p className="text-gray-700 mb-3 leading-relaxed">{note.content}</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <FaCalendar className="text-purple-500" />
                              <span>Last updated: {formatDate(note.updatedAt)}</span>
                            </div>
                          </div>
                          <Link
                            to={`/posts/${note.post._id}`}
                            className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full hover:from-purple-200 hover:to-pink-200 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
                          >
                            <FaEye className="text-purple-600" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card">
                  <div className="card-content p-12 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FaStickyNote className="text-4xl text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      No Notes Yet
                    </h3>
                    <p className="text-gray-600 mb-6">Start taking notes on posts you read!</p>
                    <Link 
                      to="/" 
                      className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg shadow-purple-500/40 hover:shadow-xl hover:shadow-purple-500/50 transform hover:-translate-y-1"
                    >
                      <FaBook /> Browse Posts
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        userData={profile?.user} 
        onUpdateSuccess={handleUpdateProfileSuccess} 
      />
    </div>
  );
};

export default Profile;