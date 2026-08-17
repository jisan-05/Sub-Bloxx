'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  className,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    updatePosition(e.clientX);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative overflow-hidden select-none aspect-[16/10] sm:aspect-[16/9] w-full border border-neutral-800 bg-neutral-950 group cursor-ew-resize touch-none',
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* After Image (Full Background Layer) */}
      <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
        <Image
          src={afterImage}
          alt="After Sun Bloxx application"
          fill
          className="object-cover pointer-events-none"
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority
        />
        <span className="absolute bottom-4 right-4 bg-neutral-950/90 backdrop-blur-md text-[#FCC101] text-xs font-bold px-3.5 py-1.5 uppercase tracking-wider border border-neutral-800 shadow-md">
          {afterLabel}
        </span>
      </div>

      {/* Before Image (Clipped Layer on Top) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none transition-[clip-path] duration-75"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
        }}
      >
        <Image
          src={beforeImage}
          alt="Before application"
          fill
          className="object-cover pointer-events-none"
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority
        />
        <span className="absolute bottom-4 left-4 bg-neutral-950/90 backdrop-blur-md text-neutral-300 text-xs font-bold px-3.5 py-1.5 uppercase tracking-wider border border-neutral-800 shadow-md">
          {beforeLabel}
        </span>
      </div>

      {/* Divider Bar & Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-[#FCC101] shadow-[0_0_12px_rgba(252,193,1,0.6)] z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FCC101] text-neutral-950 flex items-center justify-center shadow-2xl border-2 border-neutral-950 font-black text-sm select-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-3 3m0 0l3 3m-3-3h12m-3-6l3 3m0 0l-3 3" />
          </svg>
        </div>
      </div>

      {/* Subtle Hint on hover/idle */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-neutral-950/80 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-neutral-400 border border-neutral-800 pointer-events-none">
        ⇄ Drag to compare
      </div>
    </div>
  );
};
