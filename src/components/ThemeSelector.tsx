interface ThemeSelectorProps {
  currentTheme: string;
  setTheme: (theme: string) => void;
}

export function ThemeSelector({
  currentTheme,
  setTheme,
}: Readonly<ThemeSelectorProps>) {
  const themes = [
    { id: "caramel", color: "#dc8454", name: "Caramel" },
    { id: "matcha", color: "#719671", name: "Matcha" },
    { id: "ocean", color: "#3e8fc5", name: "Ocean" },
    { id: "lavender", color: "#7b4ea3", name: "Lavender" },
    { id: "sunset", color: "#ee3e77", name: "Sunset" },
  ];

  return (
    <div className="w-full h-full bg-(--bg-card) p-4 rounded-4xl border border-(--border-color) shadow-xl shadow-(color:--shadow-color) flex flex-col justify-center gap-4 relative overflow-hidden transition-colors">
      <div className="absolute inset-0 bg-linear-to-br from-white/40 to-transparent dark:from-white/5 pointer-events-none" />

      <div className="flex flex-col items-center justify-center gap-3 w-full h-full z-10 p-2">
        <h3 className="text-xs font-bold uppercase tracking-widest text-(--text-muted) opacity-80 mb-2">
          Theme
        </h3>
        <div className="flex flex-row flex-wrap items-center justify-center gap-2 md:gap-3">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setTheme(theme.id)}
              className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center transition-all ${
                currentTheme === theme.id
                  ? "ring-[3px] ring-offset-2 ring-offset-(--bg-card) scale-110 shadow-lg"
                  : "hover:scale-105 opacity-80 hover:opacity-100"
              }`}
              style={{
                backgroundColor: theme.color,
                boxShadow:
                  currentTheme === theme.id
                    ? `0 4px 14px 0 ${theme.color}66`
                    : "none",
              }}
              aria-label={`Select ${theme.name} theme`}
              title={theme.name}
            >
              {currentTheme === theme.id && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white drop-shadow-sm"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
