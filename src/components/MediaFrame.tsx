import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
  editorialGrade?: boolean;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle = 'Flex Nation Club',
  editorialGrade = true,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#141418] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${
            editorialGrade
              ? 'brightness-[0.88] contrast-[1.08] saturate-[0.88]'
              : ''
          } ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#18181D] via-[#101014] to-[#09090B] p-8 text-center"
        >
          <span className="font-display text-2xl font-semibold tracking-[0.18em] text-[#C9A96E] uppercase">
            {fallbackTitle}
          </span>
          <span className="mt-2 max-w-xs text-xs text-[#A1A19A]">
            Club photography placeholder
          </span>
        </div>
      )}
    </div>
  );
}
