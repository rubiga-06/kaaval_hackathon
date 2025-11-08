const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, 'Please add a note'],
      trim: true,
      maxlength: [2000, 'Note cannot be more than 2000 characters']
    },
    case: {
      type: mongoose.Schema.ObjectId,
      ref: 'Case',
      required: true
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    edited: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Prevent user from adding more than one note per case
NoteSchema.index({ case: 1, user: 1 }, { unique: false });

// Cascade delete notes when a case is deleted
NoteSchema.pre('remove', async function (next) {
  console.log(`Notes being removed from case ${this.case}`);
  await this.model('Case').updateMany(
    { notes: this._id },
    { $pull: { notes: this._id } }
  );
  next();
});

module.exports = mongoose.model('Note', NoteSchema);
