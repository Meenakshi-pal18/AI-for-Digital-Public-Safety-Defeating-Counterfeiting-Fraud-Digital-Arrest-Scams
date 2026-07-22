import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  description: { type: String, required: true },
  imageUrl: { type: String },
  phoneNumber: { type: String },
  upiId: { type: String },
  website: { type: String },
  category: { type: String, default: 'fraud' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Report', reportSchema);
