import React, { useEffect, useState } from 'react';

function Feedback({ message, type }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setIsVisible(false), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  if (!isVisible) return null;

  return (
    <div className={`feedback-message feedback-${type}`}>
      <i className={`fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}`}></i>
      <span>{message}</span>
    </div>
  );
}

export default Feedback;