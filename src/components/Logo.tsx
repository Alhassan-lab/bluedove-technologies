import React from 'react';

const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="BlueDove Logo"
  >
    <path
      d="M24 6C14.058 6 6 14.058 6 24C6 33.942 14.058 42 24 42C33.942 42 42 33.942 42 24C42 14.058 33.942 6 24 6Z"
      stroke="currentColor"
      strokeOpacity="0.3"
      strokeWidth="2"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M29.25 15C29.25 15 22.125 21 22.125 26.625C22.125 32.25 27.75 33.75 27.75 33.75"
      stroke="currentColor"
      strokeWidth="2"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.75 15C18.75 15 25.875 21 25.875 26.625C25.875 32.25 20.25 33.75 20.25 33.75"
      stroke="currentColor"
      strokeWidth="2"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Logo;
