import { useState, useEffect } from "react";
import { Session } from "@shared/schema";

export function useTimer(currentSession: Session | null) {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (!currentSession || currentSession.status === "paused") {
      return;
    }

    const startTime = new Date(currentSession.startTime).getTime();
    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - startTime) / 1000);
      setElapsedTime(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentSession]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const timeDisplay = currentSession ? formatTime(elapsedTime) : "0:00";

  return {
    elapsedTime,
    timeDisplay,
  };
}
