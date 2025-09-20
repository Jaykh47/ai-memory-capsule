import React, { useState, useEffect } from 'react';

function CountdownTimer({ unlockDate }) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(unlockDate) - new Date();
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [unlockDate]);

  return (
    <div className="countdown-timer">
      <style jsx>{`
        .countdown-timer {
          display: flex;
          justify-content: center;
          gap: 20px;
          padding: 30px;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
          border-radius: 15px;
          margin: 30px 0;
        }
        
        .time-unit {
          text-align: center;
          background: white;
          padding: 20px;
          border-radius: 10px;
          min-width: 80px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
        }
        
        .time-value {
          font-size: 36px;
          font-weight: bold;
          color: #667eea;
          display: block;
          line-height: 1;
        }
        
        .time-label {
          font-size: 14px;
          color: #666;
          margin-top: 8px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        @media (max-width: 600px) {
          .countdown-timer {
            gap: 10px;
            padding: 20px 10px;
          }
          
          .time-unit {
            min-width: 60px;
            padding: 15px 10px;
          }
          
          .time-value {
            font-size: 24px;
          }
          
          .time-label {
            font-size: 12px;
          }
        }
      `}</style>

      <div className="time-unit">
        <span className="time-value">{timeLeft.days || 0}</span>
        <span className="time-label">Days</span>
      </div>
      <div className="time-unit">
        <span className="time-value">{timeLeft.hours || 0}</span>
        <span className="time-label">Hours</span>
      </div>
      <div className="time-unit">
        <span className="time-value">{timeLeft.minutes || 0}</span>
        <span className="time-label">Minutes</span>
      </div>
      <div className="time-unit">
        <span className="time-value">{timeLeft.seconds || 0}</span>
        <span className="time-label">Seconds</span>
      </div>
    </div>
  );
}

export default CountdownTimer;