const express = require('express');
const {
  getCases,
  getCase,
  createCase,
  updateCase,
  deleteCase,
  casePhotoUpload,
  deleteCasePhoto,
  setPrimaryPhoto,
  addMatch,
  updateMatchStatus
} = require('../controllers/cases');

const Case = require('../models/Case');
const advancedResults = require('../middleware/advancedResults');
const { protect, authorize } = require('../middleware/auth');

// Include other resource routers
const noteRouter = require('./notes');

const router = express.Router();

// Re-route into other resource routers
router.use('/:caseId/notes', noteRouter);

// File upload
const multer = require('multer');
const path = require('path');

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/uploads/');
  },
  filename: function (req, file, cb) {
    cb(
      null,
      'case_' + Date.now() + path.extname(file.originalname)
    );
  },
});

// Check file type
function checkFileType(file, cb) {
  // Allowed extensions
  const filetypes = /jpeg|jpg|png|gif/;
  // Check extension
  const extname = filetypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  // Check mime type
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb('Error: Images only (jpeg, jpg, png, gif)');
  }
}

// Initialize upload
const upload = multer({
  storage: storage,
  limits: { fileSize: 10000000 }, // 10MB max
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
}).single('file');

// Apply protect middleware to all routes below
router.use(protect);

// Routes for /api/v1/cases
router
  .route('/')
  .get(
    advancedResults(Case, [
      { path: 'assignedTo', select: 'name email' },
      { path: 'createdBy', select: 'name email' },
    ]),
    getCases
  )
  .post(
    authorize('user', 'admin', 'investigator'),
    createCase
  );

// Routes for /api/v1/cases/:id
router
  .route('/:id')
  .get(getCase)
  .put(
    authorize('user', 'admin', 'investigator'),
    updateCase
  )
  .delete(
    authorize('user', 'admin'),
    deleteCase
  );

// Route for /api/v1/cases/:id/photo
router
  .route('/:id/photo')
  .put(
    authorize('user', 'admin', 'investigator'),
    (req, res, next) => {
      upload(req, res, (err) => {
        if (err) {
          return res.status(400).json({
            success: false,
            message: err
          });
        }
        next();
      });
    },
    casePhotoUpload
  );

// Route for /api/v1/cases/:id/photo/:photoId
router
  .route('/:id/photo/:photoId')
  .delete(
    authorize('user', 'admin', 'investigator'),
    deleteCasePhoto
  );

// Route for /api/v1/cases/:id/photo/:photoId/setprimary
router
  .route('/:id/photo/:photoId/setprimary')
  .put(
    authorize('user', 'admin', 'investigator'),
    setPrimaryPhoto
  );

// Route for /api/v1/cases/:id/matches
router
  .route('/:id/matches')
  .post(
    authorize('admin', 'investigator'),
    addMatch
  );

// Route for /api/v1/cases/:id/matches/:matchId
router
  .route('/:id/matches/:matchId')
  .put(
    authorize('admin', 'investigator'),
    updateMatchStatus
  );

module.exports = router;
