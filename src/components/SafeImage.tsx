import { useState } from 'react';
import { Heart } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  eager?: boolean;
  onClick?: () => void;
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 25%',
  eager = false,
  onClick,
}: SafeImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#fadce6] via-[#f7eef9] to-[#fdf3ee] text-[#8e5778] p-6 text-center ${className}`}
      >
        <Heart className="w-8 h-8 mb-2 opacity-60" />
        <p className="font-editorial italic text-sm">A cherished memory</p>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#f8e7ee] ${onClick ? 'cursor-pointer' : ''}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#fcebf1] via-[#f2e8fa] to-[#fff5ec] animate-pulse"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        onClick={onClick}
        style={{ objectPosition }}
        className={`w-full h-full object-cover transition-all duration-700 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
        } ${className}`}
      />
    </div>
  );
}
