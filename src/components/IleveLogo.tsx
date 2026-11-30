import React from 'react';

interface IleveLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'responsive';
}

export const IleveLogo: React.FC<IleveLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-[#FAF8F5]' : 'text-[#1E1917]';

  const sizeClass =
    size === 'sm'
      ? 'text-lg tracking-[0.18em]'
      : size === 'responsive'
      ? 'text-lg sm:text-2xl tracking-[0.18em] sm:tracking-[0.24em]'
      : size === 'lg'
      ? 'text-3xl sm:text-4xl tracking-[0.26em]'
      : 'text-2xl tracking-[0.24em]';

  return (
    <span
      className={`inline-flex items-center select-none whitespace-nowrap shrink-0 font-serif font-semibold uppercase ${textColor} ${sizeClass}`}
    >
      ILEVÉ
    </span>
  );
};
