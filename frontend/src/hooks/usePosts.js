import { useState, useEffect } from 'react';
import axios from '../api/axios';
import { toast } from 'react-toastify';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get('/posts');
      setPosts(data);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch posts');
      console.log('Backend not available, showing empty posts');
    } finally {
      setLoading(false);
    }
  };

  const fetchPost = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/posts/${id}`);
      return data;
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch post');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (postData) => {
    setLoading(true);
    setError(null);
    try {
      console.log('usePosts: Starting post creation...');
      console.log('usePosts: Post data:', postData);
      
      const { data } = await axios.post('/posts', postData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      console.log('usePosts: Post created successfully:', data);
      console.log('usePosts: Image URL in response:', data.image);
      setPosts(prev => [data, ...prev]);
      toast.success('Post created successfully!');
      return data;
    } catch (error) {
      console.error('usePosts: Error creating post:', error);
      console.error('usePosts: Error response:', error.response);
      const errorMessage = error.response?.data?.message || 'Failed to create post';
      setError(errorMessage);
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updatePost = async (id, postData) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.put(`/posts/${id}`, postData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setPosts(prev => prev.map(post => post._id === id ? data : post));
      toast.success('Post updated successfully!');
      return data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update post';
      setError(errorMessage);
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await axios.delete(`/posts/${id}`);
      setPosts(prev => prev.filter(post => post._id !== id));
      toast.success('Post deleted successfully!');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete post';
      setError(errorMessage);
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getUserPosts = async (userId) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/posts/user/${userId}`);
      return data;
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch user posts');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {
    posts,
    loading,
    error,
    fetchPosts,
    fetchPost,
    createPost,
    updatePost,
    deletePost,
    getUserPosts
  };
};