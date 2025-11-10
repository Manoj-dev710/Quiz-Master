import React, { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet } from "react-native";

const OptionResult = ({ result }: { result: boolean }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate when component appears
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
      }}
    >
      {result ? (
        <Image
          source={require("@/assets/images/correct.png")}
          style={styles.image}
        />
      ) : (
        <Image
          source={require("@/assets/images/wrong.png")}
          style={styles.image}
        />
      )}
    </Animated.View>
  );
};

export default OptionResult;

const styles = StyleSheet.create({
  image: {
    width: 30,
    height: 30,
    resizeMode: "contain",
  },
});
