import { useState, useEffect, useRef, useCallback } from "react";

export type Mode = "Work" | "Short Break" | "Long Break";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface UsePomodoroProps {
  initialWorkTime?: number;
  initialShortBreakTime?: number;
  initialLongBreakTime?: number;
}

export function usePomodoro({
  initialWorkTime = 25 * 60,
  initialShortBreakTime = 5 * 60,
  initialLongBreakTime = 15 * 60,
}: UsePomodoroProps = {}) {
  // Settings State
  const [workTime, setWorkTime] = useState(
    () => Number(localStorage.getItem("workTime")) || initialWorkTime,
  );
  const [shortBreakTime, setShortBreakTime] = useState(
    () =>
      Number(localStorage.getItem("shortBreakTime")) || initialShortBreakTime,
  );
  const [longBreakTime, setLongBreakTime] = useState(
    () => Number(localStorage.getItem("longBreakTime")) || initialLongBreakTime,
  );
  const [autoStartBreaks, setAutoStartBreaks] = useState(
    () => localStorage.getItem("autoStartBreaks") === "true",
  );
  const [autoStartPomodoros, setAutoStartPomodoros] = useState(
    () => localStorage.getItem("autoStartPomodoros") === "true",
  );
  const [volume, setVolume] = useState(() => {
    const saved = localStorage.getItem("pomodoroVolume");
    return saved === null ? 0.8 : Number(saved);
  });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("pomodoroTheme") || "caramel";
  });

  // Persist Settings
  useEffect(() => {
    localStorage.setItem("workTime", String(workTime));
    localStorage.setItem("shortBreakTime", String(shortBreakTime));
    localStorage.setItem("longBreakTime", String(longBreakTime));
    localStorage.setItem("autoStartBreaks", String(autoStartBreaks));
    localStorage.setItem("autoStartPomodoros", String(autoStartPomodoros));
    localStorage.setItem("pomodoroVolume", String(volume));
    localStorage.setItem("pomodoroTheme", theme);
  }, [
    workTime,
    shortBreakTime,
    longBreakTime,
    autoStartBreaks,
    autoStartPomodoros,
    volume,
    theme,
  ]);

  // Timer State
  const [mode, setMode] = useState<Mode>("Work");
  const [timeLeft, setTimeLeft] = useState(workTime);
  const [isActive, setIsActive] = useState(false);
  const [pomodorosCompletedToday, setPomodorosCompletedToday] = useState(0);
  const [lastCompletedDate, setLastCompletedDate] = useState(
    () =>
      localStorage.getItem("lastCompletedDate") || new Date().toDateString(),
  );

  // Task State
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
        return [];
      }
    }
    return [];
  });

  // Audio Ref
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Persist Tasks & Stats
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    // Reset pomodoros if it's a new day
    if (new Date().toDateString() === lastCompletedDate) {
      const savedCount = localStorage.getItem("pomodorosCompletedToday");
      if (savedCount !== null) {
        setPomodorosCompletedToday(Number(savedCount));
      }
    } else {
      setPomodorosCompletedToday(0);
      setLastCompletedDate(new Date().toDateString());
      localStorage.setItem("lastCompletedDate", new Date().toDateString());
      localStorage.setItem("pomodorosCompletedToday", "0");
    }
  }, [lastCompletedDate]);

  useEffect(() => {
    localStorage.setItem(
      "pomodorosCompletedToday",
      String(pomodorosCompletedToday),
    );
  }, [pomodorosCompletedToday]);

  // Sync Volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Sync Theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const handleModeChange = useCallback(
    (newMode: Mode) => {
      setMode(newMode);
      setIsActive(false);
      switch (newMode) {
        case "Work":
          setTimeLeft(workTime);
          break;
        case "Short Break":
          setTimeLeft(shortBreakTime);
          break;
        case "Long Break":
          setTimeLeft(longBreakTime);
          break;
      }
    },
    [workTime, shortBreakTime, longBreakTime],
  );

  const handleTimerCompletion = useCallback(() => {
    setIsActive(false);
    audioRef.current?.play().catch(console.error);

    // Handle Completion
    if (mode === "Work") {
      setPomodorosCompletedToday((p) => p + 1);
      // Decide next mode (every 4th pomodoro is long break)
      // Simplified: just check if next should be short or long
      const completedNow = pomodorosCompletedToday + 1;
      const nextMode = completedNow % 4 === 0 ? "Long Break" : "Short Break";
      handleModeChange(nextMode);

      if (autoStartBreaks) {
        setTimeout(() => setIsActive(true), 1000);
      }
    } else {
      handleModeChange("Work");
      if (autoStartPomodoros) {
        setTimeout(() => setIsActive(true), 1000);
      }
    }
  }, [
    mode,
    pomodorosCompletedToday,
    handleModeChange,
    autoStartBreaks,
    autoStartPomodoros,
  ]);

  // Timer Tick
  useEffect(() => {
    if (!isActive) return;

    const handleTick = () => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Push side-effects outside of the render cycle
          setTimeout(handleTimerCompletion, 0);
          return 0;
        }
        return prev - 1;
      });
    };

    const interval = setInterval(handleTick, 1000);
    return () => clearInterval(interval);
  }, [isActive, handleTimerCompletion]);

  // Adjust timer immediately if settings change while stopped
  useEffect(() => {
    if (!isActive) {
      if (mode === "Work") setTimeLeft(workTime);
      else if (mode === "Short Break") setTimeLeft(shortBreakTime);
      else if (mode === "Long Break") setTimeLeft(longBreakTime);
    }
  }, [workTime, shortBreakTime, longBreakTime, isActive, mode]);

  const toggleTimer = () => {
    if (timeLeft === 0) {
      handleModeChange(mode); // reset before starting
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    handleModeChange(mode);
  };

  const addTask = (text: string) => {
    if (!text.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text, completed: false },
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompletedTasks = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  return {
    state: {
      mode,
      timeLeft,
      isActive,
      workTime,
      shortBreakTime,
      longBreakTime,
      volume,
      tasks,
      pomodorosCompletedToday,
      autoStartBreaks,
      autoStartPomodoros,
      theme,
    },
    actions: {
      handleModeChange,
      toggleTimer,
      resetTimer,
      setWorkTime,
      setShortBreakTime,
      setLongBreakTime,
      setVolume,
      setAutoStartBreaks,
      setAutoStartPomodoros,
      addTask,
      toggleTask,
      deleteTask,
      clearCompletedTasks,
      setTheme,
    },
    audioRef,
  };
}
