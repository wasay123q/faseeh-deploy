const Note = require('../models/Note');

// @desc    Get note for a post
// @route   GET /api/notes/:postId
// @access  Private
exports.getNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      post: req.params.postId,
      user: req.user._id
    });

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create or update note
// @route   POST /api/notes/:postId
// @access  Private
exports.createOrUpdateNote = async (req, res) => {
  try {
    const { content } = req.body;
    const postId = req.params.postId;
    
    if (!req.user || !req.user._id) {
      console.error('User not authenticated');
      return res.status(401).json({ message: 'User not authenticated' });
    }
    
    const userId = req.user._id;

    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Content is required' });
    }

    console.log('Creating/Updating note:', { postId, userId, content: content.substring(0, 50) + '...' });

    let note = await Note.findOne({ post: postId, user: userId });

    if (note) {
      // Update existing note
      note.content = content;
      note = await note.save();
      console.log('Note updated successfully:', note._id);
    } else {
      // Create new note
      note = await Note.create({
        post: postId,
        user: userId,
        content
      });
      console.log('Note created successfully:', note._id);
    }

    res.json(note);
  } catch (error) {
    console.error('Error saving note - Full error:', error);
    res.status(400).json({ message: error.message || 'Failed to save note' });
  }
};

// @desc    Get all user notes
// @route   GET /api/notes/my-notes
// @access  Private
exports.getUserNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id })
      .populate('post', 'title')
      .sort({ updatedAt: -1 });

    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:noteId
// @access  Private
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.noteId);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await note.deleteOne();

    res.json({ message: 'Note removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};