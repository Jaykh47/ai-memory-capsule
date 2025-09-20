import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ImageUploader from '../components/ImageUploader';
import QRCodeDisplay from '../components/QRCodeDisplay';
import { createCapsule } from '../services/api';

function Home() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userText: '',
    unlockDate: '',
    image: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [capsuleData, setCapsuleData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.unlockDate) {
      setError('Please select an unlock date');
      return;
    }

    if (!formData.userText && !formData.image) {
      setError('Please add some text or upload an image');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await createCapsule(formData);
      setCapsuleData(data.capsule);
    } catch (err) {
      setError(err.message || 'Failed to create capsule');
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (file) => {
    setFormData(prev => ({ ...prev, image: file }));
  };

  const handleTextChange = (e) => {
    setFormData(prev => ({ ...prev, userText: e.target.value }));
  };

  const handleDateChange = (e) => {
    setFormData(prev => ({ ...prev, unlockDate: e.target.value }));
  };

  // Set minimum date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().slice(0, 16);

  if (capsuleData) {
    return (
      <div className="container">
        <h1>🎉 Time Capsule Created!</h1>
        <div className="success-message">
          Your memory has been locked until {new Date(capsuleData.unlockDate).toLocaleDateString()}
        </div>
        <QRCodeDisplay 
          qrCode={capsuleData.qrCode} 
          capsuleId={capsuleData.id}
        />
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button 
            className="button" 
            onClick={() => navigate(`/capsule/${capsuleData.id}`)}
          >
            View Capsule Page
          </button>
          <button 
            className="button" 
            onClick={() => {
              setCapsuleData(null);
              setFormData({ userText: '', unlockDate: '', image: null });
            }}
          >
            Create Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>🌟 AI Memory Time Capsule</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Capture a moment in time with AI-powered preservation
      </p>

      <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}

        <ImageUploader 
          onImageChange={handleImageChange}
          currentImage={formData.image}
        />

        <div className="input-group">
          <label htmlFor="userText">Your Memory (Optional if image uploaded)</label>
          <textarea
            id="userText"
            value={formData.userText}
            onChange={handleTextChange}
            placeholder="Describe your memory, thoughts, or feelings..."
            rows={5}
          />
        </div>

        <div className="input-group">
          <label htmlFor="unlockDate">Unlock Date & Time</label>
          <input
            type="datetime-local"
            id="unlockDate"
            value={formData.unlockDate}
            onChange={handleDateChange}
            min={minDate}
            required
          />
        </div>

        <div style={{ textAlign: 'center' }}>
          <button 
            type="submit" 
            className="button"
            disabled={loading}
          >
            {loading ? 'Creating Capsule...' : 'Create Time Capsule 🚀'}
          </button>
        </div>

        {loading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '15px', color: '#666' }}>
              AI is analyzing your memory...
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

export default Home;