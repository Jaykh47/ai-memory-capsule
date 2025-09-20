const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Capsule = require('../models/Capsule');
const upload = require('../middleware/upload');
const { uploadToCloudinary } = require('../utils/cloudinary');
const { 
  generateImageCaption, 
  detectEmotion, 
  summarizeText 
} = require('../utils/aiServices');

// Create a new capsule
router.post('/create', upload.single('image'), async (req, res) => {
  try {
    const { userText, unlockDate } = req.body;
    
    let imageUrl = null;
    let aiImageCaption = '';
    
    // Process image if uploaded
    if (req.file) {
      // Upload to Cloudinary
      imageUrl = await uploadToCloudinary(req.file.buffer, req.file.originalname);
      
      // Generate AI caption for the image
      aiImageCaption = await generateImageCaption(req.file.buffer);
    }
    
    // Combine user text with AI image caption
    const combinedText = [userText, aiImageCaption]
      .filter(Boolean)
      .join('. ');
    
    if (!combinedText) {
      return res.status(400).json({ error: 'Please provide text or upload an image' });
    }
    
    // Process with AI models
    const [emotion, summary] = await Promise.all([
      detectEmotion(combinedText),
      summarizeText(combinedText)
    ]);
    
    // Create capsule in database
    const capsule = new Capsule({
      userText: userText || '',
      imageUrl,
      aiImageCaption,
      aiSummary: summary,
      detectedEmotion: emotion,
      unlockDate: new Date(unlockDate),
      qrCodeData: '' // Will be updated after saving
    });
    
    await capsule.save();
    
    // Generate QR code with capsule URL
    const capsuleUrl = `${process.env.FRONTEND_URL}/capsule/${capsule._id}`;
    const qrCodeData = await QRCode.toDataURL(capsuleUrl);
    
    // Update capsule with QR code
    capsule.qrCodeData = qrCodeData;
    await capsule.save();
    
    res.status(201).json({
      success: true,
      capsule: {
        id: capsule._id,
        qrCode: qrCodeData,
        unlockDate: capsule.unlockDate
      }
    });
    
  } catch (error) {
    console.error('Error creating capsule:', error);
    res.status(500).json({ 
      error: 'Failed to create capsule',
      details: error.message 
    });
  }
});

// Get capsule by ID
router.get('/:id', async (req, res) => {
  try {
    const capsule = await Capsule.findById(req.params.id);
    
    if (!capsule) {
      return res.status(404).json({ error: 'Capsule not found' });
    }
    
    const now = new Date();
    const isLocked = now < new Date(capsule.unlockDate);
    
    if (isLocked) {
      // Return limited data if locked
      res.json({
        id: capsule._id,
        isLocked: true,
        unlockDate: capsule.unlockDate,
        createdAt: capsule.createdAt
      });
    } else {
      // Return full capsule data if unlocked
      res.json({
        id: capsule._id,
        isLocked: false,
        userText: capsule.userText,
        imageUrl: capsule.imageUrl,
        aiImageCaption: capsule.aiImageCaption,
        aiSummary: capsule.aiSummary,
        detectedEmotion: capsule.detectedEmotion,
        unlockDate: capsule.unlockDate,
        qrCodeData: capsule.qrCodeData,
        createdAt: capsule.createdAt
      });
    }
  } catch (error) {
    console.error('Error fetching capsule:', error);
    res.status(500).json({ error: 'Failed to fetch capsule' });
  }
});

module.exports = router;