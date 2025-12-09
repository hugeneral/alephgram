import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      
      {/* Background shape */}
      <rect x="5" y="5" width="90" height="90" rx="20" fill="url(#logoGradient)" opacity="0.1" />
      
      {/* The Aleph structure connected by nodes */}
      <path 
        d="M70 25C70 25 55 40 50 50C45 60 30 75 30 75" 
        stroke="url(#logoGradient)" 
        strokeWidth="6" 
        strokeLinecap="round" 
      />
      <path 
        d="M30 25C30 25 45 40 50 50" 
        stroke="url(#logoGradient)" 
        strokeWidth="6" 
        strokeLinecap="round" 
      />
      <path 
        d="M50 50C55 60 70 75 70 75" 
        stroke="url(#logoGradient)" 
        strokeWidth="6" 
        strokeLinecap="round" 
      />

      {/* Connection Nodes */}
      <circle cx="30" cy="25" r="5" fill="#2563EB" />
      <circle cx="70" cy="25" r="5" fill="#2563EB" />
      <circle cx="50" cy="50" r="6" fill="#4F46E5" />
      <circle cx="30" cy="75" r="5" fill="#4F46E5" />
      <circle cx="70" cy="75" r="5" fill="#4F46E5" />
    </svg>
  );
};

export default Logo;