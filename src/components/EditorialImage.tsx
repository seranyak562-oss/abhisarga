import { useState } from 'react';

interface EditorialImageProps {
  src: string | null;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackSublabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'ABHISARGA',
  fallbackSublabel = 'Architectural Study',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2D2A2A] via-[#3A3634] to-[#1D1B1A] text-[#E0E0E0] ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 400 260"
          className="absolute inset-0 h-full w-full opacity-20"
          fill="none"
        >
          <line x1="0" y1="65" x2="400" y2="65" stroke="currentColor" strokeWidth="0.75" />
          <line x1="0" y1="195" x2="400" y2="195" stroke="currentColor" strokeWidth="0.75" />
          <line x1="120" y1="0" x2="120" y2="260" stroke="currentColor" strokeWidth="0.75" />
          <line x1="280" y1="0" x2="280" y2="260" stroke="currentColor" strokeWidth="0.75" />
          <rect x="140" y="75" width="120" height="110" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="130" r="36" stroke="currentColor" strokeWidth="0.9" />
          <path d="M164 130 L236 130 M200 94 L200 166" stroke="currentColor" strokeWidth="0.6" />
        </svg>
        <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.25em] text-[#E0E0E0]/70">
          {fallbackSublabel}
        </span>
        <span className="relative z-10 mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#E0E0E0]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
