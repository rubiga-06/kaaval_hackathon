const mongoose = require('mongoose');

const CaseSchema = new mongoose.Schema({
  caseNumber: {
    type: String,
    required: true,
    unique: true
  },
  status: {
    type: String,
    enum: ['open', 'under_investigation', 'resolved', 'closed'],
    default: 'open'
  },
  missingPerson: {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'Please add an age']
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      required: true
    },
    height: {
      type: String,
      required: false
    },
    weight: {
      type: String,
      required: false
    },
    eyeColor: {
      type: String,
      required: false
    },
    hairColor: {
      type: String,
      required: false
    },
    identifyingMarks: {
      type: [String],
      required: false
    },
    lastSeen: {
      date: {
        type: Date,
        required: true
      },
      location: {
        type: String,
        required: true
      },
      details: {
        type: String,
        required: false
      }
    },
    images: [
      {
        url: String,
        public_id: String,
        isPrimary: {
          type: Boolean,
          default: false
        }
      }
    ]
  },
  contactPerson: {
    name: {
      type: String,
      required: [true, 'Please add a contact name']
    },
    relationship: {
      type: String,
      required: [true, 'Please add relationship to missing person']
    },
    phone: {
      type: String,
      required: [true, 'Please add a contact phone number']
    },
    email: {
      type: String,
      required: [true, 'Please add a contact email']
    },
    address: {
      type: String,
      required: false
    }
  },
  assignedTo: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: false
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  notes: [
    {
      content: {
        type: String,
        required: true
      },
      createdBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  matches: [
    {
      case: {
        type: mongoose.Schema.ObjectId,
        ref: 'Case',
        required: true
      },
      similarity: {
        type: Number,
        required: true,
        min: 0,
        max: 100
      },
      status: {
        type: String,
        enum: ['pending', 'confirmed', 'rejected'],
        default: 'pending'
      },
      reviewedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      reviewedAt: {
        type: Date
      },
      notes: String
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Generate case number before saving
CaseSchema.pre('save', async function(next) {
  if (!this.isNew) {
    this.updatedAt = Date.now();
    return next();
  }
  
  // Generate case number: YYYYMMDD-XXXX
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  
  // Get count of cases today for the sequence number
  const count = await this.constructor.countDocuments({
    createdAt: {
      $gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
      $lt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    }
  });
  
  const sequence = String(count + 1).padStart(4, '0');
  this.caseNumber = `${year}${month}${day}-${sequence}`;
  
  next();
});

// Cascade delete matches when a case is deleted
CaseSchema.pre('remove', async function(next) {
  await this.model('Case').updateMany(
    { 'matches.case': this._id },
    { $pull: { matches: { case: this._id } } }
  );
  next();
});

module.exports = mongoose.model('Case', CaseSchema);
