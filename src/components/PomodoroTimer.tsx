
import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";
import { Button } from "./Button/Button";

const PomodoroTimer = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && (minutes > 0 || seconds > 0)) {
      intervalRef.current = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        }
      }, 1000);
    } else if (minutes === 0 && seconds === 0 && isActive) {
      // Timer finished
      setIsActive(false);
      if (mode === 'work') {
        setMode('break');
        setMinutes(5);
      } else {
        setMode('work');
        setMinutes(25);
      }
      // Play notification sound would go here
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, minutes, seconds, mode]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    if (mode === 'work') {
      setMinutes(25);
    } else {
      setMinutes(5);
    }
    setSeconds(0);
  };

  const switchMode = (newMode: 'work' | 'break') => {
    setMode(newMode);
    setIsActive(false);
    setMinutes(newMode === 'work' ? 25 : 5);
    setSeconds(0);
  };

  return (
    <div className="text-center space-y-6">
      {/* Mode Toggle */}
      <div className="flex justify-center gap-2">
        <Button
          variant={mode === 'work' ? 'default' : 'outline'}
          size="sm"
          onClick={() => switchMode('work')}
          className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
        >
          Trabajo
        </Button>
        <Button
          variant={mode === 'break' ? 'default' : 'outline'}
          size="sm"
          onClick={() => switchMode('break')}
          className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
        >
          Descanso
        </Button>
      </div>

      {/* Timer Display */}
      <div className="text-6xl font-mono font-light text-white drop-shadow-2xl">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>

      {/* Timer Controls */}
      <div className="flex justify-center gap-4">
        <Button
          onClick={toggleTimer}
          className="bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30"
        >
          {isActive ? <Pause size={20} /> : <Play size={20} />}
        </Button>
        <Button
          onClick={resetTimer}
          className="bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30"
        >
          <RotateCcw size={20} />
        </Button>
      </div>

      {/* Mode Indicator */}
      <div className="text-white/80 text-sm">
        {mode === 'work' ? '💼 Tiempo de trabajo' : '☕ Tiempo de descanso'}
      </div>
    </div>
  );
};

export default PomodoroTimer;
