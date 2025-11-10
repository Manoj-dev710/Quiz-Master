import { Style } from "@/components/Theme/Style";
import { Colors } from "@/components/Theme/color";
import Primary from "@/components/ui/Primary";
import { useQuiz } from "@/contexts/QuizContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HIGH_SCORE_KEY = "@quiz_master_high_score";

// Main component that displays quiz results with score, high score, and question breakdown
function ResultContent() {
  const { questionList, totalQuestions } = useQuiz();
  const router = useRouter();
  const [highScore, setHighScore] = useState<number | null>(null);
  const [oldHighScore, setOldHighScore] = useState<number | null>(null);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [showHurray, setShowHurray] = useState(true);
  const hurrayOpacity = useRef(new Animated.Value(1)).current;
  const hurrayScale = useRef(new Animated.Value(1)).current;
  const scrollY = useRef(new Animated.Value(0)).current;
  const parallaxScale = useRef(new Animated.Value(1)).current;
  const parallaxOpacity = useRef(new Animated.Value(1)).current;

  // Calculates the user's score by counting how many questions were answered correctly
  const calculateScore = () => {
    let correctCount = 0;
    questionList.forEach((question) => {
      if (question.selectedAnswer === question.answer) {
        correctCount++;
      }
    });
    return correctCount;
  };

  const score = calculateScore();
  const percentage = Math.round((score / totalQuestions) * 100);

  // Handles the "Hurray" celebration popup animation - bounces in then fades out after 2 seconds
  useEffect(() => {
    hurrayScale.setValue(0);
    Animated.spring(hurrayScale, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(hurrayOpacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(hurrayScale, {
          toValue: 0.8,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowHurray(false);
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Creates parallax scroll effect - header shrinks and fades as user scrolls down
  useEffect(() => {
    const listener = scrollY.addListener(({ value }) => {
      const maxScroll = 200;
      const scrollProgress = Math.min(value / maxScroll, 1);

      parallaxScale.setValue(1 - scrollProgress * 0.2);
      parallaxOpacity.setValue(1 - scrollProgress);
    });

    return () => {
      scrollY.removeListener(listener);
    };
  }, []);

  // Loads high score from storage and checks if current score beats it, then updates storage if needed
  useEffect(() => {
    const loadAndCheckHighScore = async () => {
      try {
        const storedScore = await AsyncStorage.getItem(HIGH_SCORE_KEY);
        const currentHighScore = storedScore ? parseInt(storedScore, 10) : 0;

        if (highScore === null && currentHighScore > 0) {
          setHighScore(currentHighScore);
          setOldHighScore(currentHighScore);
        }

        if (percentage > currentHighScore) {
          const oldScore = currentHighScore > 0 ? currentHighScore : null;
          setOldHighScore(oldScore);
          await AsyncStorage.setItem(HIGH_SCORE_KEY, percentage.toString());
          setHighScore(percentage);
          setIsNewRecord(true);
        } else if (storedScore === null) {
          await AsyncStorage.setItem(HIGH_SCORE_KEY, percentage.toString());
          setHighScore(percentage);
          setOldHighScore(null);
          setIsNewRecord(false);
        } else {
          if (highScore === null || highScore !== currentHighScore) {
            setHighScore(currentHighScore);
          }

          if (oldHighScore === null && currentHighScore > 0) {
            setOldHighScore(currentHighScore);
          }

          setIsNewRecord(false);
        }
      } catch (error) {
        console.error("Error loading high score:", error);
      }
    };

    loadAndCheckHighScore();
  }, [percentage]);

  // Shows confirmation dialog and resets the high score from storage when user confirms
  const resetHighScore = () => {
    Alert.alert(
      "Reset High Score",
      "Are you sure you want to reset your high score?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            AsyncStorage.removeItem(HIGH_SCORE_KEY)
              .then(() => {
                setHighScore(null);
                Alert.alert("Success", "High score has been reset!");
              })
              .catch((error) => {
                console.error("Error resetting high score:", error);
                Alert.alert("Error", "Failed to reset high score.");
              });
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={Style.container}>
      {showHurray && (
        <Animated.View
          style={[
            styles.hurrayContainer,
            {
              opacity: hurrayOpacity,
              transform: [{ scale: hurrayScale }],
            },
          ]}
        >
          <Text style={styles.hurrayText}>🎉 Hurray! 🎉</Text>
        </Animated.View>
      )}
      <Animated.ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <Animated.View
          style={[
            {
              transform: [{ scale: parallaxScale }],
              opacity: parallaxOpacity,
            },
          ]}
        >
          <Text style={[Style.titleBig, { textAlign: "center" }]}>
            Quiz Results
          </Text>

          <View style={styles.scoreContainer}>
            <Text style={styles.scoreText}>{score}</Text>
            <Text style={styles.totalText}>out of {totalQuestions}</Text>
          </View>

          <View style={styles.percentageContainer}>
            <Text style={styles.percentageText}>
              {" "}
              Your Score: {percentage}%
            </Text>
            {highScore !== null && (
              <View style={styles.highScoreContainer}>
                <TouchableOpacity
                  onLongPress={resetHighScore}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.highScoreText,
                      isNewRecord && styles.newRecordText,
                    ]}
                  >
                    High Score: {highScore}%
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Animated.View>
        <View style={styles.detailsContainer}>
          <Text style={styles.detailsTitle}>Question Details:</Text>
          {questionList.map((question, index) => {
            const isUnattempted = question.selectedAnswer === null;
            const isCorrect = question.selectedAnswer === question.answer;
            return (
              <View key={index} style={styles.questionItem}>
                <Text style={styles.questionNumber}>Q{index + 1}:</Text>
                <Text style={styles.questionText}>{question.question}</Text>
                <Text
                  style={[
                    styles.answerText,
                    isUnattempted
                      ? styles.unattemptedAnswer
                      : isCorrect
                      ? styles.correctAnswer
                      : styles.incorrectAnswer,
                  ]}
                >
                  {isUnattempted
                    ? "Unattempted"
                    : isCorrect
                    ? "✓ Correct"
                    : "✗ Incorrect"}
                </Text>
              </View>
            );
          })}
        </View>
      </Animated.ScrollView>
      <View style={styles.buttonContainer}>
        <View style={{ flex: 1 }}>
          <TouchableOpacity style={Style.retakeButton}>
            <Text
              style={Style.retakeButtonText}
              onPress={() => router.push("/quiz" as any)}
            >
              Retake Quiz
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{ flex: 1 }}>
          <Primary title="Back to Home" onPress={() => router.push("/")} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 10,
    alignItems: "center",
  },
  scoreContainer: {
    marginTop: 30,
    alignItems: "center",
  },
  scoreText: {
    fontSize: 60,
    fontWeight: "bold",
    color: Colors.buttonColor,
  },
  totalText: {
    fontSize: 20,
    color: Colors.secondary,
    marginTop: 5,
  },
  percentageContainer: {
    marginTop: 20,
  },
  percentageText: {
    fontSize: 40,
    fontWeight: "bold",
    color: Colors.secondary,
  },
  highScoreContainer: {
    alignItems: "center",
    marginTop: 10,
  },
  highScoreText: {
    fontSize: 24,
    fontWeight: "600",
    color: Colors.buttonColor,
    textAlign: "center",
  },
  oldHighScoreText: {
    fontSize: 18,
    fontWeight: "500",
    color: Colors.disabled,
    marginBottom: 5,
    textAlign: "center",
  },
  newRecordText: {
    color: Colors.buttonColor,
    fontWeight: "bold",
  },
  detailsContainer: {
    marginTop: 30,
    width: "100%",
    padding: 10,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.secondary,
    marginBottom: 15,
  },
  questionItem: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: Colors.tertiary,
    borderRadius: 10,
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.secondary,
  },
  questionText: {
    fontSize: 14,
    color: Colors.secondary,
    marginTop: 5,
  },
  answerText: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
  correctAnswer: {
    color: Colors.buttonColor,
  },
  incorrectAnswer: {
    color: Colors.wrong,
  },
  unattemptedAnswer: {
    color: "#FFD700",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  hurrayContainer: {
    position: "absolute",
    top: 400,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 1000,
  },
  hurrayText: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.buttonColor,
    textAlign: "center",
    paddingHorizontal: 30,
    paddingVertical: 15,
    backgroundColor: Colors.tertiary,
    borderRadius: 20,
  },
});

// Default export wrapper component for the Result screen
export default function ResultScreen() {
  return <ResultContent />;
}
