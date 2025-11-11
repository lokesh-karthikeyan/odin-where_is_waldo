import React, { useState, useEffect } from 'react';
import styles from './Timer.module.css';

const Timer = ({ gameOver = false, onStop }) => {
  const [seconds, setSeconds] = useState(0);
  const [formattedTime, setFormattedTime] = useState("00:00:00");
  const [lowestDuration, setLowestDuration] = useState("00:00:00");

  useEffect(() => {
    const fetchLowestDuration = async () => {
      try {
        const response = await fetch("/api/v1/users/lowest_duration.json");
        const data = await response.json();

        if (data && data.user && data.user.duration) {
          setLowestDuration(data.user.duration);
        } else {
          setLowestDuration("00:00:00");
        }
      } catch (error) {
        console.error("Error fetching lowest duration:", error);
        setLowestDuration("00:00:00");
      }
    };

    fetchLowestDuration();
  }, []);

  useEffect(() => {
    if (gameOver) {
      if (onStop) onStop(formattedTime);
      return;
    }

    const interval = setInterval(() => {
      setSeconds(prev => {
        const newSeconds = prev + 1;
        setFormattedTime(formatTime(newSeconds));
        return newSeconds;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameOver]);

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  return (
    <div className={styles.container}>
      <h5>Lowest Duration: {lowestDuration}</h5>
      <h5>Timer: {formattedTime}</h5>
    </div>
  );
};

export default Timer;
