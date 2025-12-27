const express = require('express');
const router = express.Router();
const {
  getNote,
  createOrUpdateNote,
  getUserNotes,
  deleteNote
} = require('../controllers/noteController');
const { protect } = require('../middleware/auth');

router.get('/my-notes', protect, getUserNotes);
router.route('/:postId')
  .get(protect, getNote)
  .post(protect, createOrUpdateNote);
router.delete('/:noteId', protect, deleteNote);

module.exports = router;