const Note = require('../models/Note');
const Case = require('../models/Case');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');

// @desc    Get notes for a case
// @route   GET /api/v1/cases/:caseId/notes
// @access  Private
exports.getNotes = asyncHandler(async (req, res, next) => {
  if (req.params.caseId) {
    const notes = await Note.find({ case: req.params.caseId });
    return res.status(200).json({
      success: true,
      count: notes.length,
      data: notes
    });
  } else {
    res.status(200).json(res.advancedResults);
  }
});

// @desc    Get single note
// @route   GET /api/v1/notes/:id
// @access  Private
exports.getNote = asyncHandler(async (req, res, next) => {
  const note = await Note.findById(req.params.id).populate({
    path: 'case',
    select: 'caseNumber missingPerson.name'
  });

  if (!note) {
    return next(
      new ErrorResponse(`No note with the id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is note owner, case owner, or admin
  if (
    note.user.toString() !== req.user.id &&
    note.case.createdBy.toString() !== req.user.id &&
    req.user.role !== 'admin'
  ) {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to access this note`,
        401
      )
    );
  }

  res.status(200).json({
    success: true,
    data: note
  });
});

// @desc    Add note to case
// @route   POST /api/v1/cases/:caseId/notes
// @access  Private
exports.addNote = asyncHandler(async (req, res, next) => {
  req.body.case = req.params.caseId;
  req.body.user = req.user.id;

  const caseDoc = await Case.findById(req.params.caseId);

  if (!caseDoc) {
    return next(
      new ErrorResponse(`No case with the id of ${req.params.caseId}`, 404)
    );
  }

  // Make sure user is case owner, assigned investigator, or admin
  if (
    caseDoc.createdBy.toString() !== req.user.id &&
    (caseDoc.assignedTo && caseDoc.assignedTo.toString() !== req.user.id) &&
    req.user.role !== 'admin'
  ) {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to add a note to this case`,
        401
      )
    );
  }

  const note = await Note.create(req.body);

  res.status(201).json({
    success: true,
    data: note
  });
});

// @desc    Update note
// @route   PUT /api/v1/notes/:id
// @access  Private
exports.updateNote = asyncHandler(async (req, res, next) => {
  let note = await Note.findById(req.params.id);

  if (!note) {
    return next(
      new ErrorResponse(`No note with the id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is note owner or admin
  if (note.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to update this note`,
        401
      )
    );
  }

  // Only update the text field
  if (req.body.text) {
    note.text = req.body.text;
    note.edited = true;
    note = await note.save();
  }

  res.status(200).json({
    success: true,
    data: note
  });
});

// @desc    Delete note
// @route   DELETE /api/v1/notes/:id
// @access  Private
exports.deleteNote = asyncHandler(async (req, res, next) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return next(
      new ErrorResponse(`No note with the id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is note owner, case owner, or admin
  const caseDoc = await Case.findById(note.case);
  const isCaseOwner = caseDoc && caseDoc.createdBy.toString() === req.user.id;
  
  if (
    note.user.toString() !== req.user.id && 
    !isCaseOwner && 
    req.user.role !== 'admin'
  ) {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to delete this note`,
        401
      )
    );
  }

  await note.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});
