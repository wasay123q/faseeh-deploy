import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import axios from '../api/axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEdit, FaTrash, FaArrowLeft, FaUser, FaCalendar, FaStickyNote, FaBook, FaTags, FaLightbulb, FaComments, FaPaperPlane } from 'react-icons/fa';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { formatDate } from '../utils/formatDate';
import PostCard from '../components/posts/PostCard';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [allPosts, setAllPosts] = useState([]);
  const [note, setNote] = useState('');
  const [existingNote, setExistingNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteLoading, setNoteLoading] = useState(false);
  
  // Comments state
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);
  const [commentsLoading, setCommentsLoading] = useState(true);

  useEffect(() => {
    fetchPost();
    fetchAllPosts();
    fetchComments();
    if (user) {
      fetchNote();
    }
  }, [id, user]);

  const fetchPost = async () => {
    try {
      const { data } = await axios.get(`/posts/${id}`);
      setPost(data);
    } catch (error) {
      toast.error('Failed to fetch post');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllPosts = async () => {
    try {
      const { data } = await axios.get('/posts');
      setAllPosts(data);
    } catch (error) {
      console.error('Failed to fetch all posts');
    }
  };

  const fetchComments = async () => {
    try {
      const { data } = await axios.get(`/posts/${id}/comments`);
      setComments(data);
    } catch (error) {
      console.error('Failed to fetch comments');
    } finally {
      setCommentsLoading(false);
    }
  };

  const fetchNote = async () => {
    try {
      const { data } = await axios.get(`/notes/${id}`);
      if (data) {
        setExistingNote(data);
        setNote(data.content);
      }
    } catch (error) {
      console.log('No existing note');
    }
  };

  const handleNoteSubmit = async (e) => {
    e.preventDefault();
    if (!note.trim()) {
      toast.error('Note cannot be empty');
      return;
    }

    setNoteLoading(true);
    try {
      const { data } = await axios.post(`/notes/${id}`, { content: note });
      setExistingNote(data);
      toast.success('Note saved successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save note');
    } finally {
      setNoteLoading(false);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.info('Please login to comment');
      return;
    }

    if (!commentText.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }

    setCommentLoading(true);
    try {
      const { data } = await axios.post(`/posts/${id}/comments`, { content: commentText });
      setComments([data, ...comments]);
      setCommentText('');
      toast.success('Comment added successfully');
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      await axios.delete(`/posts/comments/${commentId}`);
      setComments(comments.filter(c => c._id !== commentId));
      toast.success('Comment deleted successfully');
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await axios.delete(`/posts/${id}`);
      toast.success('Post deleted successfully');
      navigate('/profile');
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  const suggestedPosts = useMemo(() => {
    if (!post || !post.tags || post.tags.length === 0) {
      return [];
    }

    const suggested = allPosts
      .filter(p => {
        if (p._id === post._id) return false;
        if (!p.tags || p.tags.length === 0) return false;
        return p.tags.some(tag => post.tags.includes(tag));
      })
      .slice(0, 3);

    return suggested;
  }, [post, allPosts]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full mb-6"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 text-lg font-medium"
        >
          Loading post...
        </motion.p>
      </div>
    );
  }

  if (!post) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"
      >
        <div className="card max-w-md">
          <div className="card-content p-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaBook className="text-4xl text-red-600" />
            </div>
            <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              Post Not Found
            </h1>
            <p className="text-gray-600 mb-6">The post you're looking for doesn't exist.</p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
            >
              <FaArrowLeft /> Back to Home
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  const isAuthor = user && post.author._id === user._id;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-16 md:py-24 overflow-hidden"
      >
        {post.image && (
          <div className="absolute inset-0 opacity-20">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 mix-blend-multiply"></div>
          </div>
        )}

        <div className="absolute inset-0 opacity-30">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"
          />
          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-10 right-10 w-96 h-96 bg-pink-200 rounded-full mix-blend-overlay filter blur-3xl"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ x: -5 }}
            >
              <Link 
                to="/" 
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-xl text-white hover:bg-white/20 transition-all mb-8 border border-white/20 shadow-lg font-medium"
              >
                <FaArrowLeft className="text-lg" /> Back to Home
              </Link>
            </motion.div>

            {post.category && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-bold text-white mb-6 border border-white/20"
              >
                <FaTags className="text-pink-200" />
                {post.category}
              </motion.div>
            )}
            
            <motion.h1 
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight"
            >
              {post.title}
            </motion.h1>
            
            {post.subtitle && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-purple-50 mb-6 leading-relaxed"
              >
                {post.subtitle}
              </motion.p>
            )}

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-6 text-lg"
            >
              <Link to={`/authors/${post.author?._id}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30 group-hover:border-white/50 transition-all">
                  <FaUser className="text-white" />
                </div>
                <span className="font-semibold text-white">{post.author?.username}</span>
              </Link>
              <div className="flex items-center gap-2 text-purple-100">
                <FaCalendar className="text-pink-200" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
              {comments.length > 0 && (
                <a 
                  href="#comments" 
                  className="flex items-center gap-2 text-purple-100 hover:text-white transition-colors cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  <FaComments className="text-pink-200" />
                  <span>{comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}</span>
                </a>
              )}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="currentColor" className="text-gray-50"/>
          </svg>
        </div>
      </motion.div>

      {/* Content Section */}
      <div className="bg-gradient-to-b from-gray-50 via-white to-gray-50 py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            
            {isAuthor && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap gap-3 mb-6"
              >
                <motion.div whileHover={{ scale: 1.15, rotate: 3 }} whileTap={{ scale: 0.9 }}>
                  <Link 
                    to={`/edit-post/${post._id}`} 
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg"
                  >
                    <FaEdit /> Edit Post
                  </Link>
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.15, rotate: -3 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleDeletePost}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl font-bold hover:from-red-600 hover:to-rose-700 transition-all shadow-lg"
                >
                  <FaTrash /> Delete Post
                </motion.button>
              </motion.div>
            )}

            {post.image && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="card mb-6 overflow-hidden"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-auto max-h-[600px] object-cover"
                />
              </motion.div>
            )}

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card mb-6"
            >
              <div className="card-content p-6 md:p-8">
                <div className="prose prose-lg md:prose-xl max-w-none">
                  <p className="whitespace-pre-wrap text-gray-800 leading-loose text-lg md:text-xl font-light tracking-wide">
                    {post.body}
                  </p>
                </div>
              </div>
            </motion.div>

            {post.tags && post.tags.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="card mb-6"
              >
                <div className="card-content p-5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <FaTags className="text-purple-500" />
                    <span className="font-bold text-gray-700">Tags:</span>
                    {post.tags.map((tag, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.3, rotate: -180 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: 0.6 + index * 0.15, type: "spring", bounce: 0.6 }}
                        whileHover={{ scale: 1.3, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="px-4 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-full text-sm font-semibold border border-indigo-200 cursor-pointer"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {user && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="card mb-6"
              >
                <div className="card-content p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-full flex items-center justify-center shadow-lg">
                      <FaStickyNote className="text-2xl text-yellow-600" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                      My Personal Note
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6">
                    Keep your private thoughts and insights about this post
                  </p>

                  <form onSubmit={handleNoteSubmit}>
                    <div className="relative">
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Write your private note about this post..."
                        rows="6"
                        maxLength={1000}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none bg-gradient-to-br from-yellow-50 to-amber-50 text-gray-700 placeholder-gray-400 transition-all"
                      />
                      <div className="absolute bottom-3 right-3 text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">
                        {note.length}/1000
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <div>
                        {existingNote && (
                          <p className="text-sm text-gray-500 flex items-center gap-2">
                            <FaCalendar className="text-purple-500" />
                            Last updated: {formatDate(existingNote.updatedAt)}
                          </p>
                        )}
                      </div>
                      <motion.button
                        whileHover={!noteLoading ? { scale: 1.05 } : {}}
                        whileTap={!noteLoading ? { scale: 0.95 } : {}}
                        type="submit"
                        disabled={noteLoading || !note.trim()}
                        className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-white rounded-xl font-bold hover:from-yellow-600 hover:to-amber-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {noteLoading ? (
                          <span className="flex items-center gap-2">
                            <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>⏳</motion.span>
                            Saving...
                          </span>
                        ) : existingNote ? 'Update Note' : 'Save Note'}
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {!user && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="card mb-8"
              >
                <div className="card-content p-10 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaStickyNote className="text-3xl text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Want to Take Notes?
                  </h3>
                  <p className="text-gray-600 mb-6">Login to save your personal notes on this post</p>
                  <Link 
                    to="/login" 
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
                  >
                    Login Now
                  </Link>
                </div>
              </motion.div>
            )}

            <motion.div 
              id="comments"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="card mb-6 scroll-mt-24"
            >
              <div className="card-content p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center shadow-lg">
                    <FaComments className="text-2xl text-blue-600" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Comments ({comments.length})
                  </h3>
                </div>

                {user ? (
                  <form onSubmit={handleCommentSubmit} className="mb-8">
                    <div className="relative">
                      <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Share your thoughts about this post..."
                        rows="4"
                        maxLength={500}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-700 placeholder-gray-400 transition-all"
                      />
                      <div className="absolute bottom-3 right-3 text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">
                        {commentText.length}/500
                      </div>
                    </div>
                    <div className="flex justify-end mt-4">
                      <motion.button
                        whileHover={!commentLoading ? { scale: 1.05 } : {}}
                        whileTap={!commentLoading ? { scale: 0.95 } : {}}
                        type="submit"
                        disabled={commentLoading || !commentText.trim()}
                        className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-bold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {commentLoading ? (
                          <>
                            <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>⏳</motion.span>
                            Posting...
                          </>
                        ) : (
                          <>
                            <FaPaperPlane />
                            Post Comment
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                ) : (
                  <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl text-center">
                    <p className="text-gray-600 mb-4">Login to join the conversation</p>
                    <Link 
                      to="/login" 
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
                    >
                      Login to Comment
                    </Link>
                  </div>
                )}

                <div className="space-y-4">
                  {commentsLoading ? (
                    <div className="flex justify-center py-8">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
                      />
                    </div>
                  ) : comments.length > 0 ? (
                    <AnimatePresence>
                      {comments.map((comment, index) => (
                        <motion.div
                          key={comment._id}
                          initial={{ opacity: 0, x: -100, scale: 0.8 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 100, scale: 0.8 }}
                          transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                          whileHover={{ scale: 1.02, x: 10 }}
                          className="p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200 hover:shadow-lg transition-all"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                                {(comment.author?.username || 'U')[0].toUpperCase()}
                              </div>
                              <div>
                                <p className="font-bold text-gray-900">{comment.author?.username || 'Unknown'}</p>
                                <p className="text-xs text-gray-500">{formatDate(comment.createdAt)}</p>
                              </div>
                            </div>
                            {user && comment.author._id === user._id && (
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleDeleteComment(comment._id)}
                                className="text-red-500 hover:text-red-700 transition-colors"
                              >
                                <FaTrash />
                              </motion.button>
                            )}
                          </div>
                          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{comment.content}</p>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-dashed border-blue-200"
                    >
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <FaComments className="text-6xl text-blue-300 mx-auto mb-4" />
                      </motion.div>
                      <p className="text-gray-600 text-lg font-medium mb-2">No comments yet</p>
                      <p className="text-gray-500 text-sm">Be the first to share your thoughts!</p>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>

          </div>

          {post.tags && post.tags.length > 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="max-w-7xl mx-auto mt-12"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="text-center mb-12"
              >
                <div className="inline-flex items-center gap-3 mb-4">
                  <FaLightbulb className="text-4xl text-yellow-500" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Suggested Posts
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
                <p className="text-gray-600 mt-4 text-lg">You might also like these posts with similar topics</p>
              </motion.div>

              {suggestedPosts.length > 0 ? (
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.15
                      }
                    }
                  }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {suggestedPosts.map((suggestedPost) => (
                    <motion.div 
                      key={suggestedPost._id}
                      variants={{
                        hidden: { y: 100, opacity: 0, scale: 0.5 },
                        visible: { y: 0, opacity: 1, scale: 1 }
                      }}
                      whileHover={{ y: -20, scale: 1.05, rotate: 2 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    >
                      <PostCard post={suggestedPost} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="card">
                  <div className="card-content p-10 text-center">
                    <p className="text-gray-600">No related posts found with matching tags yet. Check back later!</p>
                  </div>
                </div>
              )}
            </motion.div>
          )}

        </div>
      </div>
    </motion.div>
  );
};

export default PostDetail;
