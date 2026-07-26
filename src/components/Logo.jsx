import React from 'react';

export default function Logo({ size = 'normal', className = '' }) {
  const isLarge = size === 'large';
  let logoDimensions = isLarge ? 'w-24 h-24 md:w-32 md:h-32' : 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20';

  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      {/* PE Mark Vector Icon (Dark Navy P + 3 Electric Blue E Bars + Electric Blue Lightning Bolt) */}
      <div className={`relative flex items-center justify-center shrink-0 ${logoDimensions}`}>
        <svg
          viewBox="0 0 170 145"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(5, 5)">
            {/* 1. Dark Navy Slanted P Outer Body (#131B2E) */}
            <path
              d="M 38,10 L 85,10 C 115,10 130,26 124,54 C 118,80 96,94 66,94 L 52,94 L 40,135 L 18,135 L 38,10 Z"
              fill="#131B2E"
            />
            {/* Inner Cutout inside P loop (White #FFFFFF) */}
            <path
              d="M 58,28 L 48,74 L 68,74 C 84,74 98,66 102,48 C 105,36 98,28 84,28 L 58,28 Z"
              fill="#FFFFFF"
            />

            {/* 2. Electric Blue E 3 Slanted Horizontal Bars (#0066FF) */}
            <path d="M 126,30 L 160,30 L 155,44 L 121,44 Z" fill="#0066FF" />
            <path d="M 108,60 L 154,60 L 149,74 L 103,74 Z" fill="#0066FF" />
            <path d="M 94,92 L 148,92 L 143,106 L 89,106 Z" fill="#0066FF" />

            {/* 3. Electric Blue Lightning Bolt OVERWRITING P Stem (#0066FF) */}
            <polygon
              points="58,50 32,96 55,96 40,138 78,82 56,82 66,50"
              fill="#d8cb11ff"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
