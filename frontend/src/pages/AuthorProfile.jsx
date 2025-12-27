import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from '../api/axios';
import PostList from '../components/posts/PostList';
import { FaUser, FaEnvelope, FaCalendarAlt, FaPenNib } from 'react-icons/fa';

const AuthorProfile = () => {
    const { id } = useParams();
    const [author, setAuthor] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAuthorData = async () => {
            try {
                setLoading(true);
                // Fetch author details
                const userRes = await axios.get(`/users/${id}`);
                setAuthor(userRes.data);

                // Fetch author's posts
                const postsRes = await axios.get(`/posts/user/${id}`);
                setPosts(postsRes.data);
            } catch (err) {
                console.error('Error fetching author data:', err);
                setError('Failed to load author profile');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchAuthorData();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full mb-4"
                />
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-gray-600 font-medium"
                >
                    Loading author profile...
                </motion.p>
            </div>
        );
    }

    if (error || !author) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Author Not Found</h2>
                <p className="text-gray-600">{error || "The author you're looking for doesn't exist."}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-20 pb-12">
            {/* Author Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 mb-12 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="relative group">
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/30 p-1 bg-white/10 backdrop-blur-sm shadow-xl">
                                {author.profilePhoto ? (
                                    <img
                                        src={author.profilePhoto}
                                        alt={author.username}
                                        className="w-full h-full rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full rounded-full bg-indigo-400 flex items-center justify-center text-5xl font-bold text-white/80">
                                        {author.username.charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </div>
                            <div className="absolute bottom-2 right-2 bg-green-400 w-6 h-6 rounded-full border-4 border-indigo-600"></div>
                        </div>

                        <div className="text-center md:text-left">
                            <h1 className="text-4xl md:text-5xl font-bold mb-2">{author.username}</h1>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-indigo-100 text-sm md:text-base">
                                <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                    <FaEnvelope />
                                    <span>{author.email}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                    <FaCalendarAlt />
                                    <span>Joined {new Date(author.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                    <FaPenNib />
                                    <span>{posts.length} Posts Published</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Author's Posts */}
            <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                        <FaPenNib className="text-xl" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800">Latest Articles</h2>
                </div>

                {posts.length > 0 ? (
                    <PostList posts={posts} />
                ) : (
                    <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100/50">
                        <p className="text-gray-500 text-lg">This author hasn't published any posts yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuthorProfile;
