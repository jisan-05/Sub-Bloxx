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
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    position = Math.max(2, Math.min(98, position));
    setSliderPosition(position);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setHasInteracted(true);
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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    setHasInteracted(true);
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(2, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(98, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPosition(2);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPosition(98);
    }
  };

  useEffect(() => {
    const handleGlobalUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalUp);
    window.addEventListener('touchend', handleGlobalUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalUp);
      window.removeEventListener('touchend', handleGlobalUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="slider"
      aria-label="Before and After Image Comparison"
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuemin={0}
      aria-valuemax={100}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative overflow-hidden select-none aspect-[16/9] w-full bg-neutral-950 cursor-ew-resize touch-none focus:outline-none focus:ring-2 focus:ring-[#FCC101]/60',
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* After image — full layer */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={afterImage}
          alt="After"
          fill
          className="object-cover"
          sizes="(max-width: 1280px) 100vw, 1280px"
          priority
        />
        {/* After label */}
        <span className="absolute bottom-4 right-4 rtl:right-auto rtl:left-4 bg-neutral-950/80 text-[#FCC101] text-[11px] font-black px-3 py-1.5 uppercase tracking-[0.15em]">
          {afterLabel}
        </span>
      </div>

      {/* Before image — clipped */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt="Before"
          fill
          className="object-cover"
          sizes="(max-width: 1280px) 100vw, 1280px"
          priority
        />
        {/* Before label */}
        <span className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-950/80 text-neutral-400 text-[11px] font-black px-3 py-1.5 uppercase tracking-[0.15em]">
          {beforeLabel}
        </span>
      </div>

      {/* Slider divider */}
      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Thin gold line */}
        <div className="absolute inset-y-0 left-0 w-[2px] bg-[#FCC101]" />

        {/* Handle */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-[#FCC101] flex items-center justify-center shadow-[0_0_24px_rgba(252,193,1,0.5)]">
          <svg className="w-4 h-4 text-neutral-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-3 3m0 0l3 3m-3-3h12m-3-6l3 3m0 0l-3 3" />
          </svg>
        </div>
      </div>

      {/* Drag hint — fades after first interaction */}
      {!hasInteracted && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="bg-neutral-950/70 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-neutral-300 backdrop-blur-sm animate-pulse">
            ← Drag or Use Arrow Keys →
          </div>
        </div>
      )}
    </div>
  );
};
