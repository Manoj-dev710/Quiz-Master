import questions from "@/Data/data";
import React, { createContext, ReactNode, useContext, useState } from "react";

interface Question {
  question: string;
  options: string[];
  answer: string;
  selectedAnswer: string | null;
}

interface QuizContextType {
  questionList: Question[];
  setQuestionList: React.Dispatch<React.SetStateAction<Question[]>>;
  totalQuestions: number;
  currentQuestionIndex: number;
  setCurrentQuestionIndex: (index: number) => void;
  examName: string;
  timerPerQuestion: number;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [questionList, setQuestionList] = useState<Question[]>(
    questions.questionList
  );
  const totalQuestions = questions.totalQuestions;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const examName = questions.examName;
  const timerPerQuestion = questions.timerPerQuestion;

  return (
    <QuizContext.Provider
      value={{
        questionList,
        setQuestionList,
        totalQuestions,
        currentQuestionIndex,
        setCurrentQuestionIndex,
        examName,
        timerPerQuestion,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
};
