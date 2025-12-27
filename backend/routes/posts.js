const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  getUserPosts,
  likePost
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');
const upload = require('../config/multer');

router.route('/')
  .get(getPosts)
  .post(protect, upload.single('image'), createPost);

// Routes with specific paths MUST come before /:id to avoid conflicts
router.get('/user/:userId', getUserPosts);

// Like route MUST come before /:id to avoid conflicts
router.put('/:id/like', protect, likePost);

router.route('/:id')
  .get(getPost)
  .put(protect, upload.single('image'), updatePost)
  .delete(protect, deletePost);

module.exports = router;