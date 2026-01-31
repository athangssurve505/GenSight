import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  brandName: {
    type: String,
    required: [true, 'Brand name is required'],
    trim: true
  },
  query: {
    type: String,
    required: true
  },
  scrapedData: {
    type: mongoose.Schema.Types.Mixed,
    default: null
  },
  geminiResponse: {
    type: String,
    default: null
  },
  geoScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  mentionedInResponse: {
    type: Boolean,
    default: false
  },
  insights: {
    sentiment: String,
    keywordMatches: [String],
    recommendations: [String]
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

export default mongoose.model('Analysis', analysisSchema);
