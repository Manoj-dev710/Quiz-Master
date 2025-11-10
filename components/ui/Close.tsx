import React from "react";
import { Image, StyleSheet, TouchableOpacity } from "react-native";
import { Colors } from "../Theme/color";

const Close = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.closeIconWrapper}>
      <Image
        source={require("@/assets/images/close.png")}
        style={styles.closeIcon}
      />
    </TouchableOpacity>
  );
};

export default Close;

const styles = StyleSheet.create({
  closeIconWrapper: {
    backgroundColor: Colors.primary,
  },
  closeIcon: {
    width: 30,
    height: 30,
    resizeMode: "contain",
  },
});
