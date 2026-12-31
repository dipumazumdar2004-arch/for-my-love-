import { useState } from 'react';
import { MoonStar } from 'lucide-react';

interface MemoryImageProps {
  src: string;
  alt: string;
  scale?: number;
  objectPosition?: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function MemoryImage({
  src,
  alt,
  scale = 1,
  objectPosition = '50% 40%',
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: MemoryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#23194f] via-[#131438] to-[#341c47] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MoonStar className="mb-2 h-7 w-7 text-[#f2c97d]/80" aria-hidden="true" />
        <p className="font-display text-base italic text-[#f7f3ff]/90">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
      style={{
        objectPosition,
        ...(scale !== 1 ? { transform: `scale(${scale})` } : undefined),
      }}
    />
  );
}
