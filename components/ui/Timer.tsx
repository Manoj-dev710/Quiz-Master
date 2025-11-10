import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface TimerProps {
  initialTime?: number; // Time in seconds (e.g., 60 for 01:00)
  onTimeUp?: () => void;
}

const Timer: React.FC<TimerProps> = ({
  initialTime = 60, // Default 1 minute
  onTimeUp,
}) => {
  const [seconds, setSeconds] = useState(initialTime);

  // Reset timer when initialTime changes
  useEffect(() => {
    setSeconds(initialTime);
  }, [initialTime]);

  // Timer countdown logic
  useEffect(() => {
    if (seconds <= 0) {
      onTimeUp?.();
      return;
    }

    const interval = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds, onTimeUp]);

  // Format mm:ss
  const formatTime = (secs: number): string => {
    const mins = Math.floor(secs / 60);
    const sec = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <View style={styles.timecontainer}>
      <Image
        source={require("../../assets/images/clock.png")}
        style={styles.timeImage}
      />
      <Text style={styles.timerText}>{formatTime(seconds)}</Text>
    </View>
  );
};

export default Timer;

const styles = StyleSheet.create({
  timerText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#5F6162",
  },
  timeImage: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  timecontainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#F7F9FA",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
  },
});
