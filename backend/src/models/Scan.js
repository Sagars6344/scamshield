import mongoose from 'mongoose';

const flagSchema = new mongoose.Schema(
  { id: String, label: String, detail: String, weight: Number },
  { _id: false }
);

const scanSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['job', 'message', 'url'], default: 'job' },
    inputText: { type: String, required: true, maxlength: 20000 },
    score: { type: Number, required: true },
    verdict: { type: String, enum: ['low', 'medium', 'high'], required: true },
    flags: [flagSchema],
    mlProbability: { type: Number, default: null },
    explanation: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Scan', scanSchema);
