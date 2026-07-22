import Scan from '../models/Scan.js';
import { analyzeWithGemini } from '../utils/gemini.js';

export const analyzeText = async (req, res) => {
  try {
    const { text } = req.body;
    const prompt = `You are an AI fraud detector. Analyze the following message. Return strict JSON with fields: label (Fraud, Suspicious, Safe), riskScore (0-100), reason (short), highlightedWords (array), safetyTips (string). Message: ${text}`;
    const result = await analyzeWithGemini(prompt);
    if (req.user) await Scan.create({ user: req.user._id, type: 'text', input: text, result });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Text analysis failed' });
  }
};

export const analyzeImage = async (req, res) => {
  try {
    const result = await analyzeWithGemini('Analyze this image for fraud risk. Return JSON with label, riskScore, reasons array.');
    if (req.user) await Scan.create({ user: req.user._id, type: 'image', input: req.file?.originalname || 'uploaded-image', result });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Image analysis failed' });
  }
};

export const analyzeLink = async (req, res) => {
  try {
    const { url } = req.body;
    const prompt = `Analyze this URL for phishing or typosquatting risks. Return JSON with label, riskScore, reason, suspiciousDomain. URL: ${url}`;
    const result = await analyzeWithGemini(prompt);
    if (req.user) await Scan.create({ user: req.user._id, type: 'link', input: url, result });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Link analysis failed' });
  }
};

export const analyzeQR = async (req, res) => {
  try {
    const result = await analyzeWithGemini('Analyze this QR code image for suspicious domains. Return JSON with label, riskScore, reason, warning.');
    if (req.user) await Scan.create({ user: req.user._id, type: 'qr', input: req.file?.originalname || 'qr-image', result });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'QR analysis failed' });
  }
};

export const analyzeArrest = async (req, res) => {
  try {
    const { conversation } = req.body;
    const prompt = `You are checking a digital arrest scam conversation. Return JSON with label (Safe, Suspicious, Scam), riskScore, emergencyAdvice. Conversation: ${conversation}`;
    const result = await analyzeWithGemini(prompt);
    if (req.user) await Scan.create({ user: req.user._id, type: 'arrest', input: conversation, result });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Arrest analysis failed' });
  }
};
