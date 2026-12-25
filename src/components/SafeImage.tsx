import { useState } from 'react';
import { Heart } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F4] to-[#FAD3E0] text-[#B32856] p-4 text-center"
        role="img"
        aria-label={alt}
      >
        <Heart className="w-8 h-8 fill-[#F4A6BE] text-[#E84B7F]" strokeWidth={1.6} />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#8A5668]">{fallbackLabel}</span>
        )}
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
      draggable={false}
    />
  );
}
