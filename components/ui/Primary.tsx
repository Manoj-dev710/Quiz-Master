import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../Theme/color";

interface PrimaryProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

const Primary = ({ title, onPress, disabled = false }: PrimaryProps) => {
  const buttonStyle = disabled
    ? { backgroundColor: Colors.disabled }
    : { backgroundColor: Colors.buttonColor };
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={[styles.buttonStyle, buttonStyle]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Primary;

const styles = StyleSheet.create({
  buttonStyle: {
    padding: 10,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 20,
  },
  buttonText: {
    color: Colors.tertiary,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",
  },
});
