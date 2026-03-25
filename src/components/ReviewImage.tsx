import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function ReviewImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  if (status === 'error') {
    return (
      <div className={`bg-stone-100 flex flex-col items-center justify-center gap-2 ${className}`}>
        <ImageOff size={24} className="text-stone-300" strokeWidth={1.5} />
        <span className="text-[10px] text-stone-300 font-body font-medium tracking-wider uppercase">Photo unavailable</span>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {status === 'loading' && (
        <div className="absolute inset-0 bg-stone-100 animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`w-full h-full object-cover transition-opacity duration-300 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
