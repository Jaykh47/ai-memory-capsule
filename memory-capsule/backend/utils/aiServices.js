const axios = require('axios');

const HF_API_URL = 'https://api-inference.huggingface.co/models/';
const HF_TOKEN = process.env.HUGGINGFACE_API_TOKEN;

const headers = {
  'Authorization': `Bearer ${HF_TOKEN}`,
  'Content-Type': 'application/json'
};

// Image Captioning
async function generateImageCaption(imageBuffer) {
  try {
    const response = await axios.post(
      `${HF_API_URL}nlpconnect/vit-gpt2-image-captioning`,
      imageBuffer,
      {
        headers: {
          'Authorization': `Bearer ${HF_TOKEN}`,
          'Content-Type': 'application/octet-stream'
        },
        params: {
          wait_for_model: true
        }
      }
    );
    return response.data[0]?.generated_text || 'A memorable moment captured in time';
  } catch (error) {
    console.error('Image captioning error:', error.response?.data || error.message);
    return 'A special memory captured in an image';
  }
}

// Emotion Detection
async function detectEmotion(text) {
  try {
    const response = await axios.post(
      `${HF_API_URL}j-hartmann/emotion-english-distilroberta-base`,
      {
        inputs: text,
        options: { wait_for_model: true }
      },
      { headers }
    );
    
    if (response.data && response.data[0]) {
      const emotions = response.data[0];
      const topEmotion = emotions.reduce((max, curr) => 
        curr.score > max.score ? curr : max
      );
      return topEmotion.label || 'neutral';
    }
    return 'neutral';
  } catch (error) {
    console.error('Emotion detection error:', error.response?.data || error.message);
    return 'neutral';
  }
}

// Text Summarization
async function summarizeText(text) {
  try {
    // Ensure text is long enough for summarization
    if (text.length < 50) {
      return text; // Return as-is if too short
    }

    const response = await axios.post(
      `${HF_API_URL}facebook/bart-large-cnn`,
      {
        inputs: text,
        parameters: {
          max_length: 100,
          min_length: 20
        },
        options: { wait_for_model: true }
      },
      { headers }
    );
    
    return response.data[0]?.summary_text || text.substring(0, 100) + '...';
  } catch (error) {
    console.error('Summarization error:', error.response?.data || error.message);
    // Fallback to simple truncation
    return text.length > 100 ? text.substring(0, 100) + '...' : text;
  }
}

module.exports = {
  generateImageCaption,
  detectEmotion,
  summarizeText
};