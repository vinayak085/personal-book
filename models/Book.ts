import mongoose from 'mongoose';

const BookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a book title.'],
      trim: true,
    },
    author: {
      type: String,
      required: [true, 'Please provide an author name.'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ['Want to Read', 'Reading', 'Completed'],
        message: '{VALUE} is not a valid book status',
      },
      default: 'Want to Read',
      required: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      default: '',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

// Delete the cached model to ensure schema updates (like the 'image' field) 
// are correctly applied during Next.js Hot Module Replacement.
if (mongoose.models.Book) {
  delete mongoose.models.Book;
}

export default mongoose.model('Book', BookSchema);
