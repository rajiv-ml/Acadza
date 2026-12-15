import React from 'react';

interface AcadzaLogoProps {
  variant?: 'default' | 'inverse';
  size?: 'sm' | 'md';
}

export const AcadzaLogo: React.FC<AcadzaLogoProps> = ({
  variant = 'default',
  size = 'md',
}) => {
  const fill = variant === 'inverse' ? '#FFFFFF' : '#1F2747';
  const iconSize = size === 'sm' ? 24 : 30;
  const textClass =
    size === 'sm'
      ? 'text-[17px] tracking-[0.08em]'
      : 'text-[20px] tracking-[0.08em]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Dark navy (or white inverse) gear emblem with concentric ring — no square container */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* 8-tooth precision cog silhouette */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15.8 2.5C15.8 1.95 16.25 1.5 16.8 1.5H19.2C19.75 1.5 20.2 1.95 20.2 2.5V5.15C21.38 5.36 22.49 5.82 23.48 6.48L25.35 4.61C25.74 4.22 26.37 4.22 26.76 4.61L28.46 6.31C28.85 6.7 28.85 7.33 28.46 7.72L26.59 9.59C27.25 10.58 27.71 11.69 27.92 12.87H30.57C31.12 12.87 31.57 13.32 31.57 13.87V16.27C31.57 16.82 31.12 17.27 30.57 17.27H27.92C27.71 18.45 27.25 19.56 26.59 20.55L28.46 22.42C28.85 22.81 28.85 23.44 28.46 23.83L26.76 25.53C26.37 25.92 25.74 25.92 25.35 25.53L23.48 23.66C22.49 24.32 21.38 24.78 20.2 24.99V27.64C20.2 28.19 19.75 28.64 19.2 28.64H16.8C16.25 28.64 15.8 28.19 15.8 27.64V24.99C14.62 24.78 13.51 24.32 12.52 23.66L10.65 25.53C10.26 25.92 9.63 25.92 9.24 25.53L7.54 23.83C7.15 23.44 7.15 22.81 7.54 22.42L9.41 20.55C8.75 19.56 8.29 18.45 8.08 17.27H5.43C4.88 17.27 4.43 16.82 4.43 16.27V13.87C4.43 13.32 4.88 12.87 5.43 12.87H8.08C8.29 11.69 8.75 10.58 9.41 9.59L7.54 7.72C7.15 7.33 7.15 6.7 7.54 6.31L9.24 4.61C9.63 4.22 10.26 4.22 10.65 4.61L12.52 6.48C13.51 5.82 14.62 5.36 15.8 5.15V2.5ZM18 21.27C21.42 21.27 24.2 18.49 24.2 15.07C24.2 11.65 21.42 8.87 18 8.87C14.58 8.87 11.8 11.65 11.8 15.07C11.8 18.49 14.58 21.27 18 21.27Z"
          transform="translate(0 3)"
          fill={fill}
        />
        {/* Inner concentric ring */}
        <circle
          cx="18"
          cy="18.07"
          r="3.4"
          stroke={fill}
          strokeWidth="2.2"
          fill="none"
        />
      </svg>
      <span
        className={`font-wordmark font-extrabold uppercase leading-none ${textClass}`}
        style={{ color: fill }}
      >
        ACADZA
      </span>
    </span>
  );
};
