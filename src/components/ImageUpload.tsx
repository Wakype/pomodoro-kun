import { useState, useRef } from "react";

export function ImageUpload() {
  const [imageSrc, setImageSrc] = useState<string | null>(() => {
    return localStorage.getItem("pomodoro-kun-image") || null;
  });
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (file: File) => {
    if (file?.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64Str = e.target?.result as string;
        setImageSrc(base64Str);
        try {
          localStorage.setItem("pomodoro-kun-image", base64Str);
        } catch (err) {
          console.error(
            "Local storage quota exceeded or failed to save image.",
            err,
          );
          alert(
            "Image is too large to save to local storage. Please choose a smaller image.",
          );
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleImageUpload(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleImageUpload(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent triggering the file input
    setImageSrc(null);
    localStorage.removeItem("pomodoro-kun-image");
  };

  return (
    <button
      type="button"
      className={`w-full h-full bg-(--bg-card) rounded-4xl border ${
        isDragging
          ? "border-primary-500 bg-primary-500/10"
          : "border-(--border-color)"
      } shadow-xl shadow-(color:--shadow-color) relative overflow-hidden transition-all group cursor-pointer flex items-center justify-center`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={triggerFileInput}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleChange}
        accept="image/*"
        className="hidden"
      />

      {imageSrc ? (
        <>
          <img
            src={imageSrc}
            alt="User uploaded focus inspiration"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Subtle overlay gradient and remove button */}
          <div
            className={`absolute inset-0 bg-linear-to-t from-black/40 to-transparent flex items-end justify-center pb-4 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <button
              onClick={removeImage}
              className="bg-red-500/80 hover:bg-red-500 text-white text-xs font-semibold px-4 py-2 rounded-full backdrop-blur-sm shadow-lg transition-transform hover:scale-105"
            >
              Remove Image
            </button>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center relative group-hover:bg-black/5 dark:group-hover:bg-white/5 transition-colors">
          <div className="absolute inset-0 bg-linear-to-tr from-[rgba(192,132,252,0.15)] via-[rgba(244,114,182,0.1)] to-primary-500/10 blur-2xl z-0 opacity-50 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none" />
          <div className="z-10 flex flex-col items-center justify-center w-full h-full p-4 transition-all duration-300">
            <div className="bg-(--bg-base) p-4 rounded-full mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300 border border-(--border-color)">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary-500"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
            </div>
            <span className="text-sm font-bold tracking-wide text-(--text-base)">
              Upload Image
            </span>
            <span className="text-xs opacity-75 mt-2 max-w-[80%] mx-auto leading-relaxed text-center font-medium text-(--text-muted)">
              Click or drop image
            </span>
          </div>
        </div>
      )}
    </button>
  );
}
