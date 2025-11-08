const Case = require('../models/Case');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const path = require('path');
const fs = require('fs');

// @desc    Get all cases
// @route   GET /api/v1/cases
// @access  Private
exports.getCases = asyncHandler(async (req, res, next) => {
  res.status(200).json(res.advancedResults);
});

// @desc    Get single case
// @route   GET /api/v1/cases/:id
// @access  Private
exports.getCase = asyncHandler(async (req, res, next) => {
  const caseDoc = await Case.findById(req.params.id)
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');

  if (!caseDoc) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is case owner, admin, or assigned investigator
  if (
    caseDoc.createdBy._id.toString() !== req.user.id &&
    req.user.role !== 'admin' &&
    (caseDoc.assignedTo && caseDoc.assignedTo._id.toString() !== req.user.id)
  ) {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to access this case`,
        401
      )
    );
  }

  res.status(200).json({
    success: true,
    data: caseDoc
  });
});

// @desc    Create new case
// @route   POST /api/v1/cases
// @access  Private
exports.createCase = asyncHandler(async (req, res, next) => {
  // Add user to req.body
  req.body.createdBy = req.user.id;

  const caseDoc = await Case.create(req.body);

  res.status(201).json({
    success: true,
    data: caseDoc
  });
});

// @desc    Update case
// @route   PUT /api/v1/cases/:id
// @access  Private
exports.updateCase = asyncHandler(async (req, res, next) => {
  let caseDoc = await Case.findById(req.params.id);

  if (!caseDoc) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is case owner or admin
  if (caseDoc.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to update this case`,
        401
      )
    );
  }

  // Prevent updating case number
  if (req.body.caseNumber) {
    delete req.body.caseNumber;
  }

  caseDoc = await Case.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    data: caseDoc
  });
});

// @desc    Delete case
// @route   DELETE /api/v1/cases/:id
// @access  Private
exports.deleteCase = asyncHandler(async (req, res, next) => {
  const caseDoc = await Case.findById(req.params.id);

  if (!caseDoc) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is case owner or admin
  if (caseDoc.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to delete this case`,
        401
      )
    );
  }

  // Delete images from filesystem
  if (caseDoc.missingPerson.images && caseDoc.missingPerson.images.length > 0) {
    caseDoc.missingPerson.images.forEach(image => {
      const imagePath = path.join(
        __dirname,
        `../public/uploads/${path.basename(image.url)}`
      );
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    });
  }

  await caseDoc.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Upload photo for case
// @route   PUT /api/v1/cases/:id/photo
// @access  Private
exports.casePhotoUpload = asyncHandler(async (req, res, next) => {
  const caseDoc = await Case.findById(req.params.id);

  if (!caseDoc) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is case owner or admin
  if (caseDoc.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to update this case`,
        401
      )
    );
  }

  if (!req.files) {
    return next(new ErrorResponse(`Please upload a file`, 400));
  }

  const file = req.files.file;

  // Make sure the image is a photo
  if (!file.mimetype.startsWith('image')) {
    return next(new ErrorResponse(`Please upload an image file`, 400));
  }

  // Check filesize
  const maxSize = process.env.MAX_FILE_UPLOAD || 1000000;
  if (file.size > maxSize) {
    return next(
      new ErrorResponse(
        `Please upload an image less than ${maxSize / 1000000}MB`,
        400
      )
    );
  }

  // Create custom filename
  const ext = path.extname(file.name);
  const filename = `case_${caseDoc.caseNumber}_${Date.now()}${ext}`;
  const uploadPath = path.join(__dirname, `../public/uploads/${filename}`);

  // Move file to uploads folder
  file.mv(uploadPath, async err => {
    if (err) {
      console.error(err);
      return next(new ErrorResponse(`Problem with file upload`, 500));
    }

    // Add image to case
    const image = {
      url: `/uploads/${filename}`,
      isPrimary: caseDoc.missingPerson.images.length === 0 // Set as primary if first image
    };

    caseDoc.missingPerson.images.push(image);
    await caseDoc.save();

    res.status(200).json({
      success: true,
      data: image
    });
  });
});

// @desc    Delete case photo
// @route   DELETE /api/v1/cases/:id/photo/:photoId
// @access  Private
exports.deleteCasePhoto = asyncHandler(async (req, res, next) => {
  const caseDoc = await Case.findById(req.params.id);

  if (!caseDoc) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is case owner or admin
  if (caseDoc.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to update this case`,
        401
      )
    );
  }

  // Find the photo
  const photoIndex = caseDoc.missingPerson.images.findIndex(
    img => img._id.toString() === req.params.photoId
  );

  if (photoIndex === -1) {
    return next(
      new ErrorResponse(`Photo not found with id of ${req.params.photoId}`, 404)
    );
  }

  const photo = caseDoc.missingPerson.images[photoIndex];
  
  // Delete file from filesystem
  const imagePath = path.join(__dirname, `../public${photo.url}`);
  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }

  // Remove from array
  caseDoc.missingPerson.images.splice(photoIndex, 1);
  
  // If we deleted the primary image and there are other images, set the first one as primary
  if (photo.isPrimary && caseDoc.missingPerson.images.length > 0) {
    caseDoc.missingPerson.images[0].isPrimary = true;
  }

  await caseDoc.save();

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Set primary photo
// @route   PUT /api/v1/cases/:id/photo/:photoId/setprimary
// @access  Private
exports.setPrimaryPhoto = asyncHandler(async (req, res, next) => {
  const caseDoc = await Case.findById(req.params.id);

  if (!caseDoc) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is case owner or admin
  if (caseDoc.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(
        `User ${req.user.id} is not authorized to update this case`,
        401
      )
    );
  }

  // Find the photo
  const photo = caseDoc.missingPerson.images.find(
    img => img._id.toString() === req.params.photoId
  );

  if (!photo) {
    return next(
      new ErrorResponse(`Photo not found with id of ${req.params.photoId}`, 404)
    );
  }

  // Update all images to set isPrimary to false
  caseDoc.missingPerson.images.forEach(img => {
    img.isPrimary = false;
  });

  // Set the selected image as primary
  photo.isPrimary = true;

  await caseDoc.save();

  res.status(200).json({
    success: true,
    data: caseDoc.missingPerson.images
  });
});

// @desc    Add match to case
// @route   POST /api/v1/cases/:id/matches
// @access  Private
exports.addMatch = asyncHandler(async (req, res, next) => {
  const { caseId, similarity, notes } = req.body;

  // Check if the target case exists
  const targetCase = await Case.findById(req.params.id);
  if (!targetCase) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Check if the matched case exists
  const matchedCase = await Case.findById(caseId);
  if (!matchedCase) {
    return next(new ErrorResponse(`Case not found with id of ${caseId}`, 404));
  }

  // Check if match already exists
  const existingMatch = targetCase.matches.find(
    match => match.case.toString() === caseId
  );

  if (existingMatch) {
    return next(new ErrorResponse('Match already exists', 400));
  }

  // Add the match
  targetCase.matches.push({
    case: caseId,
    similarity,
    notes,
    reviewedBy: req.user.id
  });

  await targetCase.save();

  res.status(200).json({
    success: true,
    data: targetCase.matches[targetCase.matches.length - 1]
  });
});

// @desc    Update match status
// @route   PUT /api/v1/cases/:id/matches/:matchId
// @access  Private
exports.updateMatchStatus = asyncHandler(async (req, res, next) => {
  const { status, notes } = req.body;

  const caseDoc = await Case.findById(req.params.id);
  if (!caseDoc) {
    return next(
      new ErrorResponse(`Case not found with id of ${req.params.id}`, 404)
    );
  }

  // Find the match
  const match = caseDoc.matches.id(req.params.matchId);
  if (!match) {
    return next(
      new ErrorResponse(`Match not found with id of ${req.params.matchId}`, 404)
    );
  }

  // Update match status
  match.status = status;
  match.notes = notes || match.notes;
  match.reviewedBy = req.user.id;
  match.reviewedAt = Date.now();

  await caseDoc.save();

  res.status(200).json({
    success: true,
    data: match
  });
});
