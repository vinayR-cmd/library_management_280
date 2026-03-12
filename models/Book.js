const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title']
  },
  author: {
    type: String,
    required: [true, 'Please add an author']
  },
  isbn: {
    type: String,
    required: [true, 'Please add an ISBN'],
    unique: true
  },
  genre: {
    type: String,
    required: [true, 'Please add a genre']
  },
  publisher: {
    type: String,
    required: [true, 'Please add a publisher']
  },
  publicationYear: {
    type: Number
  },
  totalCopies: {
    type: Number,
    min: [0, 'Total copies must be a positive number']
  },
  availableCopies: {
    type: Number,
    min: [0, 'Available copies cannot be negative']
  },
  shelfLocation: {
    type: String
  },
  bookType: {
    type: String,
    enum: ['Reference', 'Circulating']
  },
  status: {
    type: String,
    enum: ['Available', 'Checked Out'],
    default: 'Available'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', BookSchema);
