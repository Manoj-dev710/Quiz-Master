import { Style } from "@/components/Theme/Style";
import { Colors } from "@/components/Theme/color";
import Close from "@/components/ui/Close";
import OptionBtn from "@/components/ui/OptionBtn";
import Primary from "@/components/ui/Primary";
import Timer from "@/components/ui/Timer";
import { useQuiz } from "@/contexts/QuizContext";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import * as Progress from "react-native-progress";
import { SafeAreaView } from "react-native-safe-area-context";

function QuizContent() {
  const router = useRouter();
  const {
    questionList,
    setQuestionList,
    totalQuestions,
    examName,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    timerPerQuestion,
  } = useQuiz();
  useEffect(() => {
    setQuestionList(
      questionList.map((question) => ({ ...question, selectedAnswer: null }))
    );
    setCurrentQuestionIndex(0);
  }, []);
  const progress = (currentQuestionIndex + 1) / totalQuestions;
  const currentSelectedAnswer =
    questionList[currentQuestionIndex].selectedAnswer || null;

  // next step
  const nextQuestion = () => {
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };
  const selectAnswehandler = (option: string) => {
    const currentQuestion = questionList[currentQuestionIndex];

    setQuestionList(
      questionList.map((question, index) =>
        index === currentQuestionIndex
          ? { ...question, selectedAnswer: option }
          : question
      )
    );
  };
  const nextbuttonDisabled = () => {
    return questionList[currentQuestionIndex].selectedAnswer === null
      ? true
      : false;
  };
  const submitQuiz = () => {
    router.push("/result" as any);
  };

  // Convert timerPerQuestion from minutes to seconds
  const timerInSeconds = timerPerQuestion * 60;

  // Handle timer expiration
  const handleTimeUp = () => {
    // Auto-advance to next question or submit if last question
    if (currentQuestionIndex < totalQuestions - 1) {
      nextQuestion();
    } else {
      submitQuiz();
    }
  };

  return (
    <SafeAreaView style={Style.container}>
      <View style={styles.flexrow}>
        <Timer
          key={currentQuestionIndex}
          initialTime={timerInSeconds}
          onTimeUp={handleTimeUp}
        />
        <Text style={styles.examText}>{examName}</Text>
        <Close onPress={() => router.push("/")} />
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBarWrapper}>
          <Progress.Bar
            progress={progress}
            width={null}
            height={10}
            color={Colors.buttonColor}
            borderWidth={0}
            unfilledColor={Colors.tertiary}
            style={styles.progressBar}
          />
        </View>
        <Text style={styles.progressText}>
          {currentQuestionIndex + 1} /{totalQuestions}
        </Text>
      </View>
      <View style={{ flex: 1, marginTop: 20 }}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
          <Text style={Style.title}>
            {questionList[currentQuestionIndex].question}
          </Text>
          <View style={{ marginTop: 20 }}>
            {questionList[currentQuestionIndex].options.map((option, index) => (
              <OptionBtn
                key={index}
                option={option}
                index={index}
                onPress={() => selectAnswehandler(option)}
                correctAnswer={questionList[currentQuestionIndex].answer}
                selectedAnswer={currentSelectedAnswer}
              />
            ))}
          </View>
        </ScrollView>
        {currentQuestionIndex === totalQuestions - 1 ? (
          <Primary
            title="Submit"
            onPress={() => submitQuiz()}
            disabled={nextbuttonDisabled()}
          />
        ) : (
          <Primary
            title="Next"
            onPress={() => nextQuestion()}
            disabled={nextbuttonDisabled()}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  flexrow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    marginTop: 10,
  },
  timerText: {
    fontSize: 14,
    color: Colors.secondary,
  },
  examText: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: "500",
  },
  progressContainer: {
    width: "100%",
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 12,
  },
  progressBarWrapper: {
    flex: 1,
  },
  progressBar: {
    backgroundColor: Colors.tertiary,
    borderRadius: 10,
  },
  progressText: {
    fontSize: 16,
    color: Colors.secondary,
    fontWeight: "500",
    minWidth: 35,
  },
});

export default function QuizScreen() {
  return <QuizContent />;
}
