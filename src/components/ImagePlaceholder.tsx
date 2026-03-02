import { useState } from "react";

export function ImagePlaceholder() {
  const [imageError, setImageError] = useState(false);

  // This would be replaced with your actual image URL later
  const imageUrl =
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop";

  return (
    <div className="w-full h-full aspect-square bg-(--bg-card) rounded-4xl border border-(--border-color) shadow-xl shadow-(color:--shadow-color) relative overflow-hidden transition-colors group cursor-pointer">
      {imageError ? (
        <div className="w-full h-full flex flex-col items-center justify-center bg-caramel-50 dark:bg-[#1a1714] text-(--text-muted) p-4 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mb-2 opacity-50"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
          <span className="text-sm font-medium">Image Placeholder</span>
          <span className="text-xs opacity-75 mt-1">Aspect ratio 1:1</span>
        </div>
      ) : (
        <img
          src={imageUrl}
          alt="Focus inspiration"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setImageError(true)}
        />
      )}

      {/* Subtle overlay gradient for depth */}
      <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
