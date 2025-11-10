import { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../Theme/color";
import OptionResult from "./OptionResult";

const getOptionLabel = (index: number): string => {
  return String.fromCharCode(97 + index); // 97 is 'a' in ASCII
};

const OptionBtn = ({
  option,
  correctAnswer,
  onPress,
  index,
  selectedAnswer,
}: {
  option: string;
  onPress: () => void;
  index: number;
  correctAnswer: string;
  selectedAnswer: string | null;
}) => {
  const isSelected = option === selectedAnswer;
  const isCorrect = option === correctAnswer;
  const hasSelectedAnswer = selectedAnswer !== null;
  const showIncorrectResult = isSelected && hasSelectedAnswer && !isCorrect;
  const showCorrectResult =
    (isSelected && isCorrect) ||
    (hasSelectedAnswer && isCorrect && !isSelected);

  const backgroundColorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (showIncorrectResult || showCorrectResult) {
      // Animate background color change
      Animated.timing(backgroundColorAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: false, // backgroundColor doesn't support native driver
      }).start();
    } else {
      backgroundColorAnim.setValue(0);
    }
  }, [showIncorrectResult, showCorrectResult]);

  const getBackgroundColor = () => {
    if (showIncorrectResult || showCorrectResult) {
      const color = showIncorrectResult ? Colors.wrong : Colors.buttonColor;
      return {
        backgroundColor: backgroundColorAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [Colors.tertiary, color],
        }),
      };
    }
    return { backgroundColor: Colors.tertiary };
  };

  const getTextColor = () => {
    if (showIncorrectResult || showCorrectResult) {
      return { color: Colors.tertiary };
    }
    return {};
  };

  return (
    <Animated.View style={[styles.optionBtn, getBackgroundColor()]}>
      <TouchableOpacity
        style={styles.touchableContent}
        onPress={onPress}
        disabled={hasSelectedAnswer}
        activeOpacity={hasSelectedAnswer ? 1 : 0.7}
      >
        {hasSelectedAnswer && (isCorrect || isSelected) ? (
          <OptionResult result={isCorrect} />
        ) : (
          <View style={styles.optionBtnTextWrapper}>
            <Text style={styles.optionBtnText}>{getOptionLabel(index)}</Text>
          </View>
        )}

        <View style={styles.optionContent}>
          <Text style={[styles.optionText, getTextColor()]}>{option}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};
export default OptionBtn;
const styles = StyleSheet.create({
  optionBtn: {
    borderRadius: 10,
    marginBottom: 10,
    overflow: "hidden",
  },
  touchableContent: {
    padding: 20,

    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  optionContent: {
    flex: 1,
  },
  optionText: {
    fontSize: 16,
    color: Colors.secondary,
  },
  resultText: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 4,
  },
  correctText: {
    color: "#4CAF50",
  },
  incorrectText: {
    color: "#F44336",
  },
  optionBtnTextWrapper: {
    width: 30,
    height: 30,
    backgroundColor: Colors.primary,
    borderRadius: 15,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  optionBtnText: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.secondary,
    textTransform: "uppercase",
  },
});
