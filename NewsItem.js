import mongoose from 'mongoose';

const newsItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  category: { type: String, default: 'Cyber Crime' },
  source: { type: String },
  publishedAt: { type: Date, default: Date.now }
});

export default mongoose.model('NewsItem', newsItemSchema);
