import NewsItem from '../models/NewsItem.js';

export const getNews = async (req, res) => {
  try {
    const news = await NewsItem.find().sort({ publishedAt: -1 });
    if (news.length === 0) {
      const seed = [
        { title: 'New QR scam targets UPI users', summary: 'Fraudsters are sending fake payment QR codes to steal funds.', category: 'QR Scam' },
        { title: 'Digital arrest scams increase nationwide', summary: 'Cybercriminals impersonate police and demand money over video calls.', category: 'Digital Arrest' },
        { title: 'Counterfeit loan apps on the rise', summary: 'Investigators warn about cloned financial apps collecting user data.', category: 'Financial Fraud' }
      ];
      await NewsItem.insertMany(seed);
      return res.json({ news: seed });
    }
    res.json({ news });
  } catch (error) {
    res.status(500).json({ message: 'News fetch failed' });
  }
};
