import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CountdownTimer from '../components/CountdownTimer';
import { getCapsule } from '../services/api';

function CapsulePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [capsule, setCapsule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCapsule();
    const interval = setInterval(fetchCapsule, 5000); // Check every 5 seconds
    return () => clearInterval(interval);
  }, [id]);

  const fetchCapsule = async () => {
    try {
      const data = await getCapsule(id);
      setCapsule(data);
      setError('');
    } catch (err) {
      setError('Failed to load capsule');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p style={{ marginTop: '15px' }}>Loading capsule...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h1>❌ Error</h1>
        <div className="error-message">{error}</div>
        <div style={{ textAlign: 'center' }}>
          <button className="button" onClick={() => navigate('/')}>
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (!capsule) {
    return (
      <div className="container">
        <h1>🔍 Capsule Not Found</h1>
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          This time capsule doesn't exist or has been removed.
        </p>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button className="button" onClick={() => navigate('/')}>
            Create New Capsule
          </button>
        </div>
      </div>
    );
  }

  if (capsule.isLocked) {
    return (
      <div className="container">
        <h1>🔒 Time Capsule Locked</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
          This memory will be revealed when the time comes...
        </p>
        <CountdownTimer unlockDate={capsule.unlockDate} />
        <div className="metadata">
          <div className="metadata-item">
            Created: {new Date(capsule.createdAt).toLocaleDateString()}
          </div>
          <div className="metadata-item">
            Unlocks: {new Date(capsule.unlockDate).toLocaleDateString()}
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button className="button" onClick={() => navigate('/')}>
            Create Another Capsule
          </button>
        </div>
      </div>
    );
  }

  // Capsule is unlocked
  return (
    <div className="container">
      <h1>✨ Time Capsule Opened!</h1>
      
      <div className="emotion-tag">
        Emotion: {capsule.detectedEmotion}
      </div>

      {capsule.imageUrl && (
        <img 
          src={capsule.imageUrl} 
          alt="Memory" 
          className="capsule-image"
        />
      )}

      {capsule.aiImageCaption && (
        <div className="ai-summary">
          <h3>🤖 AI Image Description</h3>
          <p>{capsule.aiImageCaption}</p>
        </div>
      )}

      <div className="ai-summary">
        <h3>📝 AI Summary</h3>
        <p>{capsule.aiSummary}</p>
      </div>

      {capsule.userText && (
        <div className="memory-text">
          <h3>💭 Original Memory</h3>
          <p>{capsule.userText}</p>
        </div>
      )}

      <div className="metadata">
        <div className="metadata-item">
          Created: {new Date(capsule.createdAt).toLocaleDateString()}
        </div>
        <div className="metadata-item">
          Unlocked: {new Date(capsule.unlockDate).toLocaleDateString()}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button className="button" onClick={() => navigate('/')}>
          Create New Capsule
        </button>
      </div>
    </div>
  );
}

export default CapsulePage;