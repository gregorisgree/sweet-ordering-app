import React, { useRef, useEffect, useState } from 'react';
import QrScanner from 'qr-scanner';

const QRScanner = ({ onScan }) => {
  const videoRef = useRef(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let scanner;
    
    const initializeScanner = async () => {
      try {
        scanner = new QrScanner(
          videoRef.current,
          (result) => {
            console.log('QR Code detected:', result);
            onScan(result);
          },
          {
            highlightScanRegion: true,
            highlightCodeOutline: true,
          }
        );
        
        await scanner.start();
      } catch (err) {
        setError('Failed to initialize camera: ' + err.message);
        
        // For demo purposes, simulate successful scan after 3 seconds
        setTimeout(() => {
          onScan('demo-sweet-shop-qr');
        }, 3000);
      }
    };

    initializeScanner();

    return () => {
      if (scanner) {
        scanner.destroy();
      }
    };
  }, [onScan]);

  return (
    <div className="qr-scanner">
      <div className="scanner-container">
        <h2>Scan QR Code to Enter</h2>
        <div className="video-container">
          <video ref={videoRef} className="scanner-video" />
        </div>
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <p>Demo mode: Auto-entering in 3 seconds...</p>
          </div>
        )}
        <div className="scanner-overlay">
          <div className="scan-frame"></div>
          <p>Position QR code within the frame</p>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;