<div align="center">
  <img src="./src/assets/page-light.png" alt="Pomodoro-kun Preview" width="100%" />
</div>
<div align="center">
  <img src="./src/assets/page-dark.png" alt="Pomodoro-kun Preview" width="100%" />
</div>

# 🍅 Pomodoro-kun

A Pomodoro timer application built with React + Vite and Tailwind CSS v4. Pomodoro-kun features a "bento box" UI design, smooth animations, customizable themes, and a seamless workflow for maximizing your focus and productivity.

## Key Features

- **Customizable Intervals**: Adjust Work, Short Break, and Long Break durations directly from the settings.
- **Automations**: Optionally set breaks or pomodoros to trigger automatically.
- **Task Management**: Built-in To-Do list to keep track of your goals natively.
- **Focus Environment**: Change themes (Light/Dark mode + color themes), upload inspiration images, and adjust alarm volumes.
- **Progress Tracking**: Automatically counts completed Pomodoros for the day.
- **Responsive & Modern UI**: Features a beautiful Bento-style dashboard that works seamlessly on any device size.

## Project Structure

```text
pomodoro-kun/
├── index.html                  # Main HTML entry point
├── package.json                # Dependencies and scripts (pnpm)
├── src/                        # Source code directory
│   ├── App.tsx                 # Main dashboard layout (Bento Grid)
│   ├── main.tsx                # React root component mounting
│   ├── index.css               # Global Tailwind v4 styles and CSS variables
│   ├── assets/                 # Static files (e.g., alarm.mp3 audio)
│   ├── components/             # Reusable structural components
│   │   ├── Header.tsx          # App navigation and branding logo
│   │   ├── Timer.tsx           # Core countdown timer interface
│   │   ├── TodoList.tsx        # Manage tasks list functionality
│   │   ├── Settings.tsx        # Configure durations and automations
│   │   ├── DateClock.tsx       # Real-time clock widget
│   │   ├── ImageUpload.tsx     # Custom aesthetic image uploader widget
│   │   ├── MarqueeCard.tsx     # Animated scrolling banner component
│   │   ├── ThemeSelector.tsx   # UI theme accent color picker
│   │   └── VolumeControl.tsx   # Slider to manage alarm sound volume
│   └── hooks/
│       └── usePomodoro.ts      # Custom React hook storing all the global app state and business logic
└── tailwind.config.ts          # (Or vite.config.ts) Local project settings
```

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```
2. **Run the development server:**
   ```bash
   pnpm dev
   ```
3. Open `http://localhost:5173` in your browser.

## Tech Stack

- **Framework**: React.js with Vite
- **Styling**: Tailwind CSS v4 + native CSS variables
- **Icons**: Lucide React / custom SVG icons
- **State Management**: Built-in React Hooks (`useState`, `useEffect`, `useCallback`)
- **Language**: TypeScript

## Author

Created by [waky.dev](https://github.com/Wakype).
