import { useState, useEffect } from "react";

export function DateClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const dateString = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="w-full h-full bg-(--bg-card) p-6 rounded-4xl border border-(--border-color) shadow-xl shadow-(color:--shadow-color) flex flex-col justify-center items-center relative overflow-hidden transition-colors group">
      <div className="absolute inset-0 bg-linear-to-br from-white/40 to-transparent dark:from-white/5 pointer-events-none" />

      <div className="z-10 flex flex-col items-center justify-center text-center">
        <div className="text-4xl lg:text-5xl xl:text-6xl font-black tracking-tighter text-(--text-base) drop-shadow-sm transition-transform duration-300 group-hover:scale-105">
          {timeString}
        </div>
        <div className="text-sm lg:text-base font-semibold text-(--text-muted) uppercase tracking-widest mt-2 opacity-80">
          {dateString}
        </div>
      </div>
    </div>
  );
}
