import React from "react";

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: (event: React.MouseEvent) => void;
}

export function Header({ isDark, onToggleTheme }: Readonly<HeaderProps>) {
  return (
    <header className="w-full h-full flex justify-between items-center z-10 px-2 lg:px-4">
      <div className="flex items-center gap-3 select-none group cursor-pointer">
        <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-linear-to-br from-primary-500/20 to-orange-500/20 border border-primary-500/30 shadow-lg shadow-primary-500/10 transition-all duration-300 group-hover:shadow-primary-500/20 group-hover:-translate-y-0.5 group-hover:rotate-3 overflow-hidden">
          <div className="absolute inset-0 bg-white/20 dark:bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span
            className="text-2xl group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 origin-bottom drop-shadow-md z-10"
            aria-label="tomato"
          >
            🍅
          </span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-2xl font-black tracking-tighter">
            <span className="text-transparent bg-clip-text bg-linear-to-br from-(--text-base) to-(--text-muted) dark:from-white dark:to-white/60">
              Pomodoro
            </span>
            <span className="text-transparent bg-clip-text bg-linear-to-br from-primary-400 to-primary-600">
              -kun
            </span>
          </h1>
          <span className="text-[10px] font-bold uppercase tracking-widest text-(--text-muted) opacity-60 -mt-1 group-hover:opacity-100 transition-opacity">
            Focus Timer
          </span>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          onClick={onToggleTheme}
          className="p-2.5 bg-white dark:bg-(--bg-card) rounded-xl border border-(--border-color) shadow-sm hover:shadow hover:-translate-y-0.5 transition-all text-(--text-base)"
          aria-label="Toggle Theme"
        >
          {isDark ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
        <a
          href="https://github.com/Wakype"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 bg-white dark:bg-(--bg-card) rounded-xl border border-(--border-color) shadow-sm hover:shadow hover:-translate-y-0.5 transition-all text-(--text-base) flex items-center justify-center group"
          aria-label="GitHub"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:text-primary-500 transition-colors"
          >
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.18-.38 6.5-1.5 6.5-7a5.25 5.25 0 0 0-1.5-3.8 4.33 4.33 0 0 0-.1-3.2s-1.2-.4-3.9 1.4a13.38 13.38 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a4.33 4.33 0 0 0-.1 3.2 5.25 5.25 0 0 0-1.5 3.8c0 5.5 3.32 6.64 6.5 7.03a4.8 4.8 0 0 0-1 3.03V22" />
            <path d="M9 20c-5 1.5-5-2.5-7-3" />
          </svg>
        </a>
      </div>
    </header>
  );
}
