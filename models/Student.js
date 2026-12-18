const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      maxlength: [100, 'Name must be 100 characters or fewer.']
    },
    age: {
      type: Number,
      required: [true, 'Age is required.'],
      min: [16, 'Age must be at least 16.'],
      max: [60, 'Age must be 60 or less.'],
      validate: {
        validator: Number.isInteger,
        message: 'Age must be a whole number.'
      }
    },
    grade: {
      type: String,
      required: [true, 'Grade is required.'],
      trim: true,
      maxlength: [30, 'Grade must be 30 characters or fewer.']
    },
    major: {
      type: String,
      required: [true, 'Major is required.'],
      enum: {
        values: ['CS', 'Math', 'Physics'],
        message: 'Please choose CS, Math, or Physics.'
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
