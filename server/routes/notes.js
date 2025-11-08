const express = require('express');
const {
  getNotes,
  getNote,
  addNote,
  updateNote,
  deleteNote
} = require('../controllers/notes');

const Note = require('../models/Note');
const advancedResults = require('../middleware/advancedResults');
const { protect } = require('../middleware/auth');

const router = express.Router({ mergeParams: true });

// Apply protect middleware to all routes below
router.use(protect);

// Routes for /api/v1/cases/:caseId/notes
router
  .route('/')
  .get(
    advancedResults(Note, {
      path: 'user',
      select: 'name email role'
    }),
    getNotes
  )
  .post(addNote);

// Routes for /api/v1/cases/:caseId/notes/:id
router
  .route('/:id')
  .get(getNote)
  .put(updateNote)
  .delete(deleteNote);

module.exports = router;
