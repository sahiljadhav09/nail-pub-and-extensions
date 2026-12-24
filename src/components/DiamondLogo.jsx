import React from 'react';

export default function DiamondLogo({ className = 'w-8 h-7' }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 6H62L76 22L40 58L4 22L18 6Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M4 22H76"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M24 6L18 22L40 58L62 22L56 6"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M36 22L40 58L44 22"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
