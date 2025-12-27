const BlogPost = require('../models/BlogPost');
const { uploadToImgBB } = require('../utils/imgbbUpload');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
exports.getPosts = async (req, res) => {
  try {
    const posts = await BlogPost.find()
      .populate('author', 'username')
      .sort({ createdAt: -1 })
      .limit(20);

    // Log the posts to see what image URLs we have
    console.log('Posts from database:');
    posts.forEach(post => {
      console.log(`Post: ${post.title}, Image URL: ${post.image || 'No image'}`);
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single post
// @route   GET /api/posts/:id
// @access  Public
exports.getPost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id)
      .populate('author', 'username email');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create post
// @route   POST /api/posts
// @access  Private
exports.createPost = async (req, res) => {
  try {
    console.log('Create post request received');
    console.log('User:', req.user);
    console.log('Body:', req.body);
    console.log('File:', req.file ? 'File present' : 'No file');
    
    const { title, body, subtitle, category, tags } = req.body;

    if (!title || !body) {
      return res.status(400).json({ message: 'Title and body are required' });
    }

    // Parse tags if it's a JSON string
    let parsedTags = [];
    if (tags) {
      try {
        parsedTags = typeof tags === 'string' ? JSON.parse(tags) : tags;
      } catch (error) {
        console.error('Error parsing tags:', error);
        parsedTags = [];
      }
    }

    let imageUrl = '';
    
    // Handle image upload to ImgBB
    if (req.file) {
      console.log('Processing image upload...');
      console.log('File details:', {
        originalname: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size
      });
      
      const imageName = `post-${Date.now()}`;
      const uploadResult = await uploadToImgBB(req.file.buffer, imageName);
      
      console.log('ImgBB upload result:', uploadResult);
      
      if (uploadResult.success) {
        imageUrl = uploadResult.url;
        console.log('Image uploaded successfully:', imageUrl);
      } else {
        console.error('ImgBB upload failed:', uploadResult.error);
        return res.status(400).json({ message: 'Image upload failed: ' + uploadResult.error });
      }
    }

    console.log('Creating post in database with image URL:', imageUrl);
    const post = await BlogPost.create({
      title,
      body,
      subtitle,
      category: category || '',
      tags: parsedTags,
      image: imageUrl,
      author: req.user._id
    });

    console.log('Post created, populating author...');
    const populatedPost = await BlogPost.findById(post._id)
      .populate('author', 'username');

    console.log('Final post to be sent:', {
      id: populatedPost._id,
      title: populatedPost.title,
      category: populatedPost.category,
      tags: populatedPost.tags,
      image: populatedPost.image,
      author: populatedPost.author.username
    });

    console.log('Sending response...');
    res.status(201).json(populatedPost);
  } catch (error) {
    console.error('Create post error:', error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update post
// @route   PUT /api/posts/:id
// @access  Private
exports.updatePost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is post author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this post' });
    }

    const { title, body, subtitle, category, tags } = req.body;
    
    // Parse tags if it's a JSON string
    let parsedTags = post.tags;
    if (tags !== undefined) {
      try {
        parsedTags = typeof tags === 'string' ? JSON.parse(tags) : tags;
      } catch (error) {
        console.error('Error parsing tags:', error);
      }
    }
    
    let imageUrl = post.image; // Keep existing image by default

    // Handle new image upload to ImgBB
    if (req.file) {
      const imageName = `post-updated-${Date.now()}`;
      const uploadResult = await uploadToImgBB(req.file.buffer, imageName);
      
      if (uploadResult.success) {
        imageUrl = uploadResult.url;
      } else {
        return res.status(400).json({ message: 'Image upload failed: ' + uploadResult.error });
      }
    }

    post.title = title || post.title;
    post.body = body || post.body;
    post.subtitle = subtitle || post.subtitle;
    post.category = category !== undefined ? category : post.category;
    post.tags = parsedTags;
    post.image = imageUrl;

    const updatedPost = await post.save();
    const populatedPost = await BlogPost.findById(updatedPost._id)
      .populate('author', 'username');

    res.json(populatedPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private
exports.deletePost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is post author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    // Note: ImgBB images don't need manual deletion since they're hosted externally
    // You could implement delete_url functionality if needed in the future

    await post.deleteOne();

    res.json({ message: 'Post removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's posts
// @route   GET /api/posts/user/:userId
// @access  Public
exports.getUserPosts = async (req, res) => {
  try {
    const posts = await BlogPost.find({ author: req.params.userId })
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Like a post
// @route   PUT /api/posts/:id/like
// @access  Private
exports.likePost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user already liked the post
    const alreadyLiked = post.likes.some(
      userId => userId.toString() === req.user._id.toString()
    );

    if (alreadyLiked) {
      // Unlike: Remove user from likes array
      post.likes = post.likes.filter(
        userId => userId.toString() !== req.user._id.toString()
      );
    } else {
      // Like: Add user to likes array
      post.likes.push(req.user._id);
    }

    await post.save();

    const updatedPost = await BlogPost.findById(post._id)
      .populate('author', 'username')
      .populate('likes', 'username');

    res.json({
      _id: updatedPost._id,
      likes: updatedPost.likes,
      likesCount: updatedPost.likes.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};