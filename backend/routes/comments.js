const express = require('express');
const router = express.Router();
const {
  getComments,
  createComment,
  deleteComment
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

// Routes for comments on a specific post
router.route('/:postId/comments')
  .get(getComments)
  .post(protect, createComment);

// Route for deleting a comment
router.delete('/comments/:id', protect, deleteComment);

module.exports = router;