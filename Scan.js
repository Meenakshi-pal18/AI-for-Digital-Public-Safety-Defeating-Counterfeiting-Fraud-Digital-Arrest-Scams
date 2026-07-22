import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, required: true },
  input: { type: String },
  result: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Scan', scanSchema);
