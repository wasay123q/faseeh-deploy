import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';
import { FaCalendarAlt, FaArrowRight, FaUser, FaClock, FaHeart } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const PostCard = ({ post }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes || []);
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [isLiking, setIsLiking] = useState(false);

  // Update likes when post changes
  useEffect(() => {
    setLikes(post.likes || []);
    setLikesCount(post.likes?.length || 0);
  }, [post.likes]);

  const imageUrl = post.image && post.image.trim() !== ''
    ? post.image 
    : 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80';

  // Check if current user has liked the post
  const isLiked = user && likes.some(like => {
    const likeId = typeof like === 'string' ? like : like._id;
    return likeId === user._id;
  });

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log('Like button clicked');
    console.log('User:', user);
    console.log('Post ID:', post._id);

    if (!user) {
      toast.info('Please login to like posts');
      return;
    }

    if (isLiking) {
      console.log('Already liking, ignoring...');
      return;
    }

    setIsLiking(true);
    console.log('Sending like request...');

    try {
      const { data } = await axios.put(`/posts/${post._id}/like`);
      console.log('Like response:', data);
      
      setLikes(data.likes);
      setLikesCount(data.likesCount);
      
      toast.success(isLiked ? 'Post unliked!' : 'Post liked!', {
        position: "bottom-right",
        autoClose: 2000,
      });
    } catch (error) {
      console.error('Error liking post:', error);
      console.error('Error response:', error.response?.data);
      toast.error(error.response?.data?.message || 'Failed to like post');
    } finally {
      setIsLiking(false);
      console.log('Like request completed');
    }
  };

  return (
    <Link to={`/posts/${post._id}`} className="block h-full">
      <article className="card stagger-item group cursor-pointer flex flex-col h-full">
        {/* Featured Image - Reduced Height */}
        <div className="card-image-wrapper relative overflow-hidden rounded-t-2xl" style={{ height: '200px' }}>
        <img 
          src={imageUrl} 
          alt={post.title}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80';
          }}
          loading="lazy"
        />
        
        {/* Category Badge */}
        {post.category && (
          <div className="category-badge">
            {post.category}
          </div>
        )}

        {/* Like Button - Top Right */}
        <button
          onClick={handleLike}
          disabled={isLiking}
          className={`absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md border-2 shadow-lg z-10 ${
            isLiked
              ? 'bg-red-500/90 border-red-300 shadow-red-500/50'
              : 'bg-white/90 border-white/50 hover:bg-red-50 hover:border-red-200'
          } ${isLiking ? 'scale-95 cursor-wait' : 'hover:scale-110 cursor-pointer'}`}
        >
          <FaHeart 
            className={`text-xl transition-all duration-300 ${
              isLiked ? 'text-white' : 'text-gray-400 hover:text-red-500'
            }`}
          />
        </button>
      </div>

      {/* Content Section - Reduced Spacing */}
      <div className="card-content p-5 flex flex-col flex-grow">
        {/* Title - Reduced Font Size */}
        <Link to={`/posts/${post._id}`} className="block mb-2">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-2 leading-tight">
            {post.title}
          </h2>
        </Link>

        {/* Subtitle - Smaller, Italic, Gray Text */}
        {post.subtitle && (
          <p className="text-sm text-gray-500 mb-3 italic line-clamp-2 font-light leading-relaxed">
            {post.subtitle}
          </p>
        )}

        {/* Excerpt - Medium Gray Color */}
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed text-sm">
          {post.body}
        </p>

        {/* Spacer to push button to bottom */}
        <div className="flex-grow"></div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-4"></div>

        {/* Author Avatar, Name & Publication Date */}
        <div className="flex items-center justify-between mb-4">
          <Link to={`/authors/${post.author?._id}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            {/* Author Avatar */}
            <div className="relative">
              <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                {(post.author?.username || 'U')[0].toUpperCase()}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            
            {/* Author Name & Date */}
            <div className="flex flex-col">
              <span className="font-bold text-gray-900 text-sm">
                {post.author?.username || 'Unknown'}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <FaClock className="text-[10px]" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
            </div>
          </Link>

          {/* Likes Count */}
          <div className="flex items-center gap-2 text-gray-600">
            <FaHeart className={`text-lg transition-colors ${isLiked ? 'text-red-500' : 'text-gray-400'}`} />
            <span className="font-bold text-sm">{likesCount}</span>
          </div>
        </div>

        {/* Tags - Display actual tags from post */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Read Full Article Button - 3D Gradient with Shadow & Hover Animation */}
        <Link 
          to={`/posts/${post._id}`}
          className="relative inline-flex items-center justify-center gap-2.5 px-6 py-3 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-sm overflow-hidden group/btn shadow-2xl shadow-indigo-500/40 hover:shadow-3xl hover:shadow-indigo-500/60 transition-all duration-500 transform hover:-translate-y-2 active:translate-y-0"
          style={{
            boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4), 0 8px 10px -6px rgba(99, 102, 241, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
          }}
        >
          <span className="relative z-10 tracking-wide">Read Full Article</span>
          <FaArrowRight className="relative z-10 transform transition-all duration-500 group-hover/btn:translate-x-2 group-hover/btn:scale-110" />
          
          {/* Animated Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
          
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
          
          {/* Inner Glow */}
          <div className="absolute inset-0 rounded-xl opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" 
               style={{
                 boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.2)'
               }}>
          </div>
        </Link>
      </div>
    </article>
    </Link>
  );
};

export default PostCard;