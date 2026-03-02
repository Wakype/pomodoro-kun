export function MarqueeCard() {
  return (
    <div className="w-full h-full bg-(--bg-card) p-4 rounded-4xl border border-(--border-color) shadow-xl shadow-(color:--shadow-color) flex items-center relative overflow-hidden transition-colors">
      <div className="absolute inset-0 bg-linear-to-r from-primary-500/10 via-transparent to-primary-500/10 pointer-events-none z-10" />

      {/* Marquee Wrapper */}
      <div className="flex whitespace-nowrap overflow-hidden z-0">
        <div className="animate-marquee inline-flex gap-8 items-center text-xl font-black tracking-widest uppercase text-primary-500 opacity-80">
          <span>Stay Focused</span>
          <span>•</span>
          <span>Keep Grinding</span>
          <span>•</span>
          <span>Pomodoro-kun</span>
          <span>•</span>
          <span>Achieve Greatness</span>
          <span>•</span>
          <span>Break Time</span>
          <span>•</span>
        </div>
        <div
          className="animate-marquee inline-flex gap-8 items-center text-xl font-black tracking-widest uppercase text-primary-500 opacity-80"
          aria-hidden="true"
        >
          <span>Stay Focused</span>
          <span>•</span>
          <span>Keep Grinding</span>
          <span>•</span>
          <span>Pomodoro-kun</span>
          <span>•</span>
          <span>Achieve Greatness</span>
          <span>•</span>
          <span>Break Time</span>
          <span>•</span>
        </div>
      </div>
    </div>
  );
}
