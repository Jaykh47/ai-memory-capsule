import React, { useState } from 'react';

function ImageUploader({ onImageChange, currentImage }) {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageChange(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    onImageChange(null);
    setPreview(null);
  };

  return (
    <div className="image-uploader">
      <style jsx>{`
        .image-uploader {
          margin-bottom: 25px;
        }
        
        .upload-area {
          border: 2px dashed #667eea;
          border-radius: 10px;
          padding: 30px;
          text-align: center;
          background: rgba(102, 126, 234, 0.05);
          transition: all 0.3s;
          cursor: pointer;
        }
        
        .upload-area:hover {
          background: rgba(102, 126, 234, 0.1);
          border-color: #764ba2;
        }
        
        .upload-label {
          display: block;
          cursor: pointer;
          color: #667eea;
          font-weight: 500;
        }
        
        .upload-icon {
          font-size: 48px;
          margin-bottom: 10px;
        }
        
        .file-input {
          display: none;
        }
        
        .preview-container {
          position: relative;
          display: inline-block;
          margin-top: 20px;
        }
        
        .preview-image {
          max-width: 100%;
          max-height: 300px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .remove-button {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #ff6b6b;
          color: white;
          border: none;
          border-radius: 50%;
          width: 30px;
          height: 30px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          transition: transform 0.2s;
        }
        
        .remove-button:hover {
          transform: scale(1.1);
        }
      `}</style>

      {!preview ? (
        <div className="upload-area">
          <label htmlFor="imageInput" className="upload-label">
            <div className="upload-icon">📸</div>
            <div>Click to upload an image</div>
            <div style={{ fontSize: '14px', color: '#999', marginTop: '5px' }}>
              JPG, PNG, GIF up to 5MB
            </div>
          </label>
          <input
            type="file"
            id="imageInput"
            className="file-input"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <div className="preview-container">
            <img src={preview} alt="Preview" className="preview-image" />
            <button className="remove-button" onClick={removeImage}>
              ×
            </button>
          </div>
          <p style={{ marginTop: '10px', color: '#666' }}>
            Image ready to upload
          </p>
        </div>
      )}
    </div>
  );
}

export default ImageUploader;