import React from 'react';
import QRCode from 'react-qr-code';

function QRCodeDisplay({ qrCode, capsuleId }) {
  const capsuleUrl = `${window.location.origin}/capsule/${capsuleId}`;

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = `capsule-${capsuleId}.png`;
    link.click();
  };

  return (
    <div className="qr-code-container">
      <h3>📱 Scan to Access Your Time Capsule</h3>
      <div style={{ background: 'white', padding: '16px', display: 'inline-block' }}>
        <QRCode value={capsuleUrl} size={200} />
      </div>
      <p style={{ marginTop: '20px', color: '#666', fontSize: '14px' }}>
        Save this QR code to access your memory in the future
      </p>
      <button className="button" onClick={downloadQR}>
        Download QR Code
      </button>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#999' }}>
        Direct link: <code>{capsuleUrl}</code>
      </div>
    </div>
  );
}

export default QRCodeDisplay;