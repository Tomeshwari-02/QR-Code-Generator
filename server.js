import express from 'express';
import cors from 'cors';
import QRCode from 'qrcode';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/generate', async (req, res) => {
  try {
    const { text, size = 256, colorDark = '#000000', colorLight = '#ffffff' } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });

    const qrDataURL = await QRCode.toDataURL(text, {
      width: parseInt(size),
      color: {
        dark: colorDark,
        light: colorLight
      }
    });

    res.json({ qrDataURL });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate QR code' });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
