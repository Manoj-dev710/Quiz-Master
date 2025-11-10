# Quiz Master - Project Documentation

## Overview

Quiz Master is a mobile quiz application built with React Native and Expo. The app allows users to take timed quizzes, track their scores, and view detailed results with high score tracking.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Technology Stack](#technology-stack)
3. [Features](#features)
4. [Architecture](#architecture)
5. [Components](#components)
6. [Context API](#context-api)
7. [Screens](#screens)
8. [Data Flow](#data-flow)
9. [Key Functions](#key-functions)
10. [Storage](#storage)
11. [Styling](#styling)

---

## Project Structure

```
quiz-master/
├── app/                    # Main application screens (Expo Router)
│   ├── _layout.tsx         # Root layout configuration
│   ├── (tabs)/             # Tab navigation group
│   │   ├── _layout.tsx     # Tab layout
│   │   └── index.tsx        # Home/Welcome screen
│   ├── quiz.tsx            # Quiz screen
│   └── result.tsx           # Results screen
├── components/              # Reusable components
│   ├── Page/               # Page-level components
│   │   └── Welcome.tsx     # Welcome/home page component
│   ├── Theme/               # Theme-related files
│   │   ├── color.ts        # Color constants
│   │   └── Style.ts        # Global styles
│   └── ui/                  # UI components
│       ├── Close.tsx        # Close button component
│       ├── OptionBtn.tsx    # Quiz option button
│       ├── OptionResult.tsx  # Result option display
│       ├── Primary.tsx      # Primary button component
│       ├── SplashScreen.tsx # Splash screen component
│       └── Timer.tsx        # Timer component
├── contexts/                # React Context providers
│   └── QuizContext.tsx      # Quiz state management
├── Data/                    # Data files
│   └── data.js              # Quiz questions data
├── constants/               # App constants
│   └── theme.ts             # Theme constants
├── hooks/                   # Custom React hooks
│   ├── use-color-scheme.ts # Color scheme hook
│   ├── use-color-scheme.web.ts
│   └── use-theme-color.ts  # Theme color hook
├── android/                 # Android native code
├── assets/                  # Static assets (images, etc.)
└── scripts/                 # Utility scripts
```

---

## Technology Stack

### Core Technologies

- **React Native** (v0.81.5) - Mobile app framework
- **Expo** (v54.0.22) - Development platform and tooling
- **TypeScript** (v5.9.2) - Type-safe JavaScript
- **React** (v19.1.0) - UI library

### Key Libraries

- **expo-router** (v6.0.14) - File-based routing
- **@react-native-async-storage/async-storage** (v2.1.0) - Local storage
- **react-native-progress** (v5.0.1) - Progress bars
- **react-native-safe-area-context** (v5.6.0) - Safe area handling
- **react-native-reanimated** (v4.1.1) - Animations

---

## Features

### 1. Quiz Taking

- Multiple choice questions
- Timer per question
- Progress tracking
- Answer selection
- Navigation between questions

### 2. Results Display

- Score calculation (correct answers / total)
- Percentage score
- High score tracking
- Question-by-question breakdown
- Color-coded results (correct/incorrect/unattempted)

### 3. High Score Management

- Automatic high score detection
- Persistent storage using AsyncStorage
- High score reset functionality (long press)
- New record celebration

### 4. Animations

- "Hurray" celebration popup with bounce animation
- Parallax scroll effect on results header
- Smooth transitions

### 5. UI/UX

- Progress bar showing quiz completion
- Timer countdown per question
- Auto-advance on timer expiration
- Disabled state for Next/Submit buttons
- Responsive design

---

## Architecture

### File-Based Routing (Expo Router)

The app uses Expo Router for navigation:

- `app/index.tsx` → Home/Welcome screen
- `app/quiz.tsx` → Quiz screen
- `app/result.tsx` → Results screen

### State Management

- **React Context API** - Global quiz state
- **Local State** - Component-specific state (useState)
- **AsyncStorage** - Persistent storage for high scores

### Component Hierarchy

```
App Root
├── QuizProvider (Context)
│   ├── Home Screen
│   ├── Quiz Screen
│   └── Result Screen
```

---

## Components

### Page Components

#### `Welcome.tsx`

- Home screen component
- Displays welcome message and quiz start button
- Entry point for the quiz

### UI Components

#### `Primary.tsx`

- Primary button component
- Handles disabled state
- Used for "Next" and "Submit" actions

#### `OptionBtn.tsx`

- Quiz option button
- Shows selected state
- Highlights correct answer (in results)

#### `Timer.tsx`

- Countdown timer component
- Calls callback when time expires
- Resets on question change

#### `Close.tsx`

- Close button component
- Used to exit quiz and return home

### Theme Components

#### `color.ts`

- Centralized color definitions
- Theme colors (primary, secondary, button, etc.)

#### `Style.ts`

- Global style definitions
- Reusable style objects

---

## Context API

### QuizContext

**Location:** `contexts/QuizContext.tsx`

**Purpose:** Manages global quiz state across the application

**State:**

- `questionList` - Array of all questions with answers
- `totalQuestions` - Total number of questions
- `currentQuestionIndex` - Current question being displayed
- `examName` - Name of the exam/quiz
- `timerPerQuestion` - Timer duration in minutes

**Functions:**

- `setQuestionList` - Update question list
- `setCurrentQuestionIndex` - Navigate between questions

**Usage:**

```typescript
const { questionList, currentQuestionIndex, totalQuestions } = useQuiz();
```

---

## Screens

### 1. Home Screen (`app/(tabs)/index.tsx`)

- **Purpose:** Welcome screen and quiz entry point
- **Features:**
  - Welcome message
  - Start quiz button
  - Safe area handling

### 2. Quiz Screen (`app/quiz.tsx`)

- **Purpose:** Main quiz interface
- **Features:**
  - Question display
  - Multiple choice options
  - Timer countdown
  - Progress bar
  - Next/Submit button
  - Close button to exit

**Key Functions:**

- `nextQuestion()` - Move to next question
- `selectAnswehandler()` - Handle answer selection
- `submitQuiz()` - Navigate to results
- `handleTimeUp()` - Auto-advance on timer expiration

### 3. Result Screen (`app/result.tsx`)

- **Purpose:** Display quiz results and statistics
- **Features:**
  - Score display (correct/total)
  - Percentage score
  - High score tracking
  - Question breakdown
  - Retake quiz button
  - Back to home button

**Key Functions:**

- `calculateScore()` - Count correct answers
- `resetHighScore()` - Reset high score (long press)
- `loadAndCheckHighScore()` - Load and compare high score

---

## Data Flow

### Quiz Flow

1. User starts quiz from home screen
2. Quiz screen loads questions from context
3. User selects answers (stored in context)
4. Timer counts down per question
5. On timer expiration or manual next, move to next question
6. On last question, submit quiz
7. Navigate to results screen

### Results Flow

1. Results screen calculates score
2. Load high score from AsyncStorage
3. Compare current score with high score
4. If new record, save to storage
5. Display results with breakdown
6. User can retake quiz or return home

---

## Key Functions

### Quiz Screen Functions

#### `calculateScore()`

- **Location:** `app/result.tsx`
- **Purpose:** Counts correct answers
- **Returns:** Number of correct answers

#### `nextQuestion()`

- **Location:** `app/quiz.tsx`
- **Purpose:** Advances to next question
- **Updates:** `currentQuestionIndex` in context

#### `selectAnswehandler(option: string)`

- **Location:** `app/quiz.tsx`
- **Purpose:** Handles answer selection
- **Updates:** `selectedAnswer` for current question

#### `submitQuiz()`

- **Location:** `app/quiz.tsx`
- **Purpose:** Navigates to results screen
- **Action:** Router push to `/result`

### Result Screen Functions

#### `calculateScore()`

- **Location:** `app/result.tsx`
- **Purpose:** Calculates user's score
- **Logic:** Loops through questions, counts matches between `selectedAnswer` and `answer`

#### `resetHighScore()`

- **Location:** `app/result.tsx`
- **Purpose:** Resets high score from storage
- **UI:** Shows confirmation alert dialog
- **Action:** Removes high score from AsyncStorage

#### `loadAndCheckHighScore()`

- **Location:** `app/result.tsx`
- **Purpose:** Loads and compares high score
- **Logic:**
  1. Load high score from AsyncStorage
  2. Compare with current percentage
  3. If higher, save new high score
  4. Update state with new record flag

### Animation Functions

#### Hurray Animation (useEffect)

- **Location:** `app/result.tsx`
- **Purpose:** Celebration popup animation
- **Sequence:**
  1. Bounce in (scale 0 → 1)
  2. Wait 2 seconds
  3. Fade out and shrink
  4. Hide popup

#### Parallax Scroll Effect (useEffect)

- **Location:** `app/result.tsx`
- **Purpose:** Header parallax on scroll
- **Effect:** Header shrinks and fades as user scrolls

---

## Storage

### AsyncStorage

- **Library:** `@react-native-async-storage/async-storage`
- **Purpose:** Persistent local storage
- **Usage:** High score storage

**Storage Key:**

```typescript
const HIGH_SCORE_KEY = "@quiz_master_high_score";
```

**Operations:**

- `getItem()` - Load high score
- `setItem()` - Save high score
- `removeItem()` - Reset high score

**Data Format:**

- Stored as string (percentage: "85")
- Converted to number when loaded

---

## Styling

### Theme System

- **Colors:** Defined in `components/Theme/color.ts`
- **Styles:** Global styles in `components/Theme/Style.ts`
- **Usage:** Import and use across components

### Style Approach

- **StyleSheet.create()** - React Native style objects
- **Inline styles** - For dynamic values
- **SafeAreaView** - Handle device safe areas

### Color Coding

- **Correct Answer:** Green (Colors.buttonColor)
- **Incorrect Answer:** Red (Colors.wrong)
- **Unattempted:** Yellow (#FFD700)

---

## Data Structure

### Question Object

```typescript
interface Question {
  question: string; // Question text
  options: string[]; // Array of answer options
  answer: string; // Correct answer
  selectedAnswer: string | null; // User's selected answer
}
```

### Quiz Data Structure

```typescript
{
  questionList: Question[];  // Array of questions
  totalQuestions: number;     // Total count
  timerPerQuestion: number;   // Timer in minutes
  examName: string;           // Quiz name
}
```

---

## Navigation

### Expo Router

- File-based routing system
- Routes defined by file structure in `app/` directory
- Navigation using `useRouter()` hook

**Routes:**

- `/` - Home screen
- `/quiz` - Quiz screen
- `/result` - Results screen

**Navigation Methods:**

```typescript
router.push("/quiz"); // Navigate to quiz
router.push("/result"); // Navigate to results
router.push("/"); // Navigate to home
```

---

## Development Notes

### Timer Implementation

- Timer resets on each question change (using `key` prop)
- Timer converts minutes to seconds
- Auto-advances on expiration

### Progress Calculation

```typescript
const progress = (currentQuestionIndex + 1) / totalQuestions;
```

### Score Calculation

```typescript
const percentage = Math.round((score / totalQuestions) * 100);
```

### Button States

- Next/Submit buttons disabled when no answer selected
- Checked via `selectedAnswer === null`

---

## Future Enhancements

Potential improvements:

- Multiple quiz categories
- Difficulty levels
- Question shuffling
- Statistics dashboard
- Share results
- Offline mode
- Question explanations
- Review mode

---

## Version Information

- **App Version:** 1.0.0
- **Package Name:** com.anonymous.quizmaster
- **Platform:** iOS, Android, Web

---

## Support

For issues or questions:

- Check Expo documentation: https://docs.expo.dev
- Review React Native docs: https://reactnative.dev
- Check project README.md for setup instructions
