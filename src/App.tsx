import { useState } from "react";
import { usePomodoro } from "./hooks/usePomodoro";
import { Header } from "./components/Header";
import { Timer } from "./components/Timer";
import { TodoList } from "./components/TodoList";
import { Settings } from "./components/Settings";
import { VolumeControl } from "./components/VolumeControl";
import { ThemeSelector } from "./components/ThemeSelector";
import { ImageUpload } from "./components/ImageUpload";
import { DateClock } from "./components/DateClock";
import { MarqueeCard } from "./components/MarqueeCard";
import alarmSound from "./assets/alarm.mp3";

function App() {
  const { state, actions, audioRef } = usePomodoro();
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  // Handle Theme Toggle
  const toggleTheme = () => {
    const isSystemDark = document.documentElement.classList.contains("dark");
    const willBeDark = !isSystemDark;

    setIsDark(willBeDark);
    if (willBeDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className="min-h-screen xl:h-screen w-full flex flex-col p-4 sm:p-6 transition-colors duration-300 relative overflow-x-hidden xl:overflow-hidden bg-(--bg-base) text-(--text-base) overflow-y-auto">
      {/* Background Dots Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-20 dark:opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(var(--text-muted) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Hidden Audio Element */}
      {audioRef && <audio ref={audioRef} src={alarmSound} preload="auto" />}

      {/* Header Row */}
      <div className="z-10 w-full mb-4">
        <Header isDark={isDark} onToggleTheme={toggleTheme} />
      </div>

      {/* Main Bento Grid */}
      <div className="z-10 flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 md:grid-rows-12 gap-4 lg:gap-6 pb-2 min-h-0">
        {/* Top Row: Marquee */}
        <div className="md:col-span-12 md:row-span-1 w-full h-[60px] md:h-full min-h-[60px]">
          <MarqueeCard />
        </div>

        {/* Main Timer Block */}
        <div className="md:col-span-8 md:row-span-7 w-full h-full min-h-[400px]">
          <Timer
            mode={state.mode}
            timeLeft={state.timeLeft}
            isActive={state.isActive}
            onModeChange={actions.handleModeChange}
            onToggleTimer={actions.toggleTimer}
            onResetTimer={actions.resetTimer}
          />
        </div>

        {/* Task List */}
        <div className="md:col-span-4 md:row-span-7 w-full h-full min-h-[400px] flex">
          <TodoList
            tasks={state.tasks}
            onAddTask={actions.addTask}
            onToggleTask={actions.toggleTask}
            onDeleteTask={actions.deleteTask}
            onClearCompleted={actions.clearCompletedTasks}
          />
        </div>

        {/* Bottom Left: Settings */}
        <div className="md:col-span-3 md:row-span-4 w-full h-full min-h-[200px]">
          <Settings
            workTime={state.workTime}
            shortBreakTime={state.shortBreakTime}
            longBreakTime={state.longBreakTime}
            autoStartBreaks={state.autoStartBreaks}
            autoStartPomodoros={state.autoStartPomodoros}
            setWorkTime={actions.setWorkTime}
            setShortBreakTime={actions.setShortBreakTime}
            setLongBreakTime={actions.setLongBreakTime}
            setAutoStartBreaks={actions.setAutoStartBreaks}
            setAutoStartPomodoros={actions.setAutoStartPomodoros}
          />
        </div>

        {/* Bottom Middle: Theme & Volume (Stacked) */}
        <div className="md:col-span-3 md:row-span-4 w-full h-full flex flex-col gap-4 lg:gap-6">
          <div className="flex-1 w-full h-1/2 min-h-[100px]">
            <ThemeSelector
              currentTheme={state.theme}
              setTheme={actions.setTheme}
            />
          </div>
          <div className="flex-1 w-full h-1/2 bg-(--bg-card) p-4 rounded-4xl border border-(--border-color) shadow-xl shadow-(color:--shadow-color) flex flex-col justify-center relative overflow-hidden transition-colors min-h-[100px]">
            <div className="absolute inset-0 bg-linear-to-br from-white/40 to-transparent dark:from-white/5 pointer-events-none" />
            <div className="z-10 flex flex-col items-center justify-center w-full h-full relative">
              <VolumeControl
                volume={state.volume}
                setVolume={actions.setVolume}
              />
            </div>
          </div>
        </div>

        {/* Bottom Right-Middle: Date Clock */}
        <div className="md:col-span-3 md:row-span-4 w-full h-full min-h-[200px]">
          <DateClock />
        </div>

        {/* Bottom Right: Image Placeholder */}
        <div className="md:col-span-3 md:row-span-4 w-full h-full flex items-center justify-center min-h-[200px]">
          <ImageUpload />
        </div>
      </div>

      {/* Bottom Right WM */}
      <a
        href="https://github.com/Wakype"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-0 text-xs font-black tracking-widest uppercase text-(--text-muted) opacity-40 hover:opacity-100 hover:text-primary-500 transition-all duration-300"
      >
        waky.dev
      </a>
    </div>
  );
}

export default App;
