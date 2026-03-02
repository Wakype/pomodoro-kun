import React, { useRef, useState, useEffect } from "react";

interface VolumeControlProps {
  volume: number;
  setVolume: (v: number) => void;
}

export function VolumeControl({
  volume,
  setVolume,
}: Readonly<VolumeControlProps>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const updateVolumeFromEvent = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let newVolume = (clientX - rect.left) / rect.width;

    if (newVolume < 0) newVolume = 0;
    if (newVolume > 1) newVolume = 1;

    setVolume(Math.round(newVolume * 100) / 100);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    updateVolumeFromEvent(e.clientX);
    if (containerRef.current) containerRef.current.style.touchAction = "none";
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let newVolume = (e.clientX - rect.left) / rect.width;

      if (newVolume < 0) newVolume = 0;
      if (newVolume > 1) newVolume = 1;

      setVolume(Math.round(newVolume * 100) / 100);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      if (containerRef.current) containerRef.current.style.touchAction = "";
    };

    if (isDragging) {
      globalThis.addEventListener("pointermove", handlePointerMove);
      globalThis.addEventListener("pointerup", handlePointerUp);
    }
    return () => {
      globalThis.removeEventListener("pointermove", handlePointerMove);
      globalThis.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging, setVolume]);

  let VolumeIcon;
  if (volume === 0) {
    VolumeIcon = (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="23" x2="17" y1="9" y2="15" />
        <line x1="17" x2="23" y1="9" y2="15" />
      </svg>
    );
  } else if (volume < 0.5) {
    VolumeIcon = (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      </svg>
    );
  } else {
    VolumeIcon = (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    );
  }

  return (
    <div className="flex flex-col w-full h-full relative justify-center px-2">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-(--text-muted)">
          Volume
        </h3>
        <div className="flex items-center gap-1.5 text-primary-500">
          {VolumeIcon}
          <span className="text-lg font-black tracking-tighter w-8 text-right text-(--text-base)">
            {Math.round(volume * 100)}
          </span>
        </div>
      </div>

      {/* Horizontal Slider Track */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        className="w-full h-10 relative cursor-pointer group flex items-center"
      >
        {/* Background Track */}
        <div className="absolute w-full h-3 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden" />

        {/* Active Track */}
        <div
          className="absolute h-3 bg-primary-500 rounded-full shadow-[0_0_12px_rgba(var(--color-primary-500),0.5)] transition-all duration-100 ease-out"
          style={{ width: `${volume * 100}%` }}
        />

        {/* Thumb */}
        <div
          className={`absolute w-6 h-6 bg-white border-2 border-(--border-color) rounded-full shadow-lg transform -translate-x-1/2 transition-transform duration-150 ease-out ${isDragging ? "scale-125" : "group-hover:scale-110"}`}
          style={{ left: `${volume * 100}%` }}
        />
      </div>
    </div>
  );
}
