const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BlogPost',
    required: true
  },
  content: {
    type: String,
    required: [true, 'Please add note content']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index for user-post combination
NoteSchema.index({ user: 1, post: 1 }, { unique: true });

// Update timestamp before saving
NoteSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('Note', NoteSchema);