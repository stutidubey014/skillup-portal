import React from 'react';
import './InfiniteMarquee.css'; // We will create this CSS file

const InfiniteMarquee = ({ children, speed = 35, direction = "left" }) => {
  return (
    <div className="relative w-full overflow-hidden whitespace-nowrap py-4">
      <div 
        className={`inline-block animate-marquee-${direction} `}
        style={{ '--marquee-speed': `${speed}s` }}
      >
        {children}
        {children} {/* Duplicate children for seamless loop */}
      </div>
    </div>
  );
};

export default InfiniteMarquee;
