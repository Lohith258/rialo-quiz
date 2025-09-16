import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Trophy, Medal, ThumbsUp, Book, Lightbulb, Info, Rocket, RotateCcw } from "lucide-react";

interface QuizQuestion {
  q: string;
  a: string[];
  correct: number;
  explanation: string;
}

const quiz: QuizQuestion[] = [
  {
    q: "Who is building Rialo?",
    a: ["Subzero Labs", "Google", "Binance"],
    correct: 0,
    explanation: "Subzero Labs is the innovative team behind Rialo's development."
  },
  {
    q: "How much funding did Rialo raise in their seed round?",
    a: ["$5 million", "$20 million", "$100 million"],
    correct: 1,
    explanation: "Rialo successfully raised $20 million in their seed funding round."
  },
  {
    q: "What does Rialo focus on?",
    a: ["Real-world data integration", "Gaming NFTs only", "Meme coins"],
    correct: 0,
    explanation: "Rialo specializes in real-world data integration for blockchain applications."
  },
  {
    q: "Is Rialo a Layer 1 blockchain?",
    a: ["Yes", "No"],
    correct: 1,
    explanation: "Rialo is not a Layer 1 blockchain but focuses on innovative blockchain solutions."
  },
  {
    q: "Which execution environments does Rialo support?",
    a: ["Solana VM + RISC-V", "EVM only", "Cosmos SDK only"],
    correct: 0,
    explanation: "Rialo supports both Solana VM and RISC-V execution environments."
  },
  {
    q: "What's a key feature of Rialo smart contracts?",
    a: ["Event-driven logic & real-time reactivity", "Only static transactions", "Just staking rewards"],
    correct: 0,
    explanation: "Rialo smart contracts excel at event-driven logic and real-time reactivity."
  },
  {
    q: "Which companies invested in Rialo?",
    a: ["Pantera, Coinbase Ventures, Variant", "Tesla, Apple, Samsung", "No investors yet"],
    correct: 0,
    explanation: "Top-tier investors including Pantera, Coinbase Ventures, and Variant backed Rialo."
  }
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);
  const [showResults, setShowResults] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const progress = (current / quiz.length) * 100;

  useEffect(() => {
    document.title = "Rialo Knowledge Quiz 🚀";
    
    // Cleanup on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const checkAnswer = (selectedIndex: number) => {
    if (answered) return;

    setAnswered(true);
    setSelectedAnswer(selectedIndex);
    const q = quiz[current];
    const isCorrect = selectedIndex === q.correct;

    if (isCorrect) {
      setScore(score + 1);
      setFeedback({
        message: "Correct! Great job!",
        isCorrect: true
      });
    } else {
      setFeedback({
        message: `Incorrect. ${q.explanation}`,
        isCorrect: false
      });
    }

    timeoutRef.current = setTimeout(() => {
      if (current + 1 < quiz.length) {
        setCurrent(current + 1);
        setAnswered(false);
        setSelectedAnswer(null);
        setFeedback(null);
      } else {
        setShowResults(true);
      }
      timeoutRef.current = null;
    }, 2500);
  };

  const resetQuiz = () => {
    // Clear any pending timeout to prevent race conditions
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    
    setCurrent(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
    setFeedback(null);
    setShowResults(false);
  };

  const getResultMessage = () => {
    const percentage = Math.round((score / quiz.length) * 100);
    
    if (percentage >= 85) {
      return {
        message: "Outstanding! You're a Rialo expert! 🚀",
        icon: Trophy,
        color: "text-yellow-400"
      };
    } else if (percentage >= 70) {
      return {
        message: "Great job! You know Rialo well! 🎯",
        icon: Medal,
        color: "text-primary"
      };
    } else if (percentage >= 50) {
      return {
        message: "Good effort! Keep learning about Rialo! 💪",
        icon: ThumbsUp,
        color: "text-blue-400"
      };
    } else {
      return {
        message: "Time to dive deeper into Rialo! 📚",
        icon: Book,
        color: "text-muted-foreground"
      };
    }
  };

  if (showResults) {
    const result = getResultMessage();
    const ResultIcon = result.icon;
    const percentage = Math.round((score / quiz.length) * 100);

    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-2xl mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Rocket className="text-primary-foreground text-xl" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Rialo Knowledge Quiz
              </h1>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm text-muted-foreground" data-testid="progress-text">
                {quiz.length} / {quiz.length}
              </span>
            </div>
            <Progress value={100} className="progress-bar" data-testid="progress-bar" />
          </div>

          <Card className="bg-card border border-border rounded-2xl p-8 shadow-2xl animate-bounce-in" data-testid="quiz-container">
            <div className="text-center">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <ResultIcon className={`text-4xl ${result.color}`} />
                </div>
                <h2 className="text-3xl font-bold mb-2" data-testid="results-title">Quiz Complete!</h2>
                <p className={`text-xl ${result.color} mb-4`} data-testid="results-message">{result.message}</p>
              </div>
              
              <div className="bg-secondary rounded-xl p-6 mb-6">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="final-score">
                  {score}/{quiz.length}
                </div>
                <div className="text-muted-foreground">Questions Correct</div>
                <div className="mt-2">
                  <Progress value={percentage} className="mb-2" />
                  <div className="text-sm text-muted-foreground" data-testid="final-percentage">
                    {percentage}% Score
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={resetQuiz}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105"
                data-testid="button-retry"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Take Quiz Again
              </Button>
              
              <p className="text-muted-foreground text-sm mt-6">
                <Lightbulb className="inline mr-2 h-4 w-4" />
                Want to learn more? Visit the official Rialo documentation
              </p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-2xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Rocket className="text-primary-foreground text-xl" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Rialo Knowledge Quiz
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">Test your knowledge about the future of blockchain</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted-foreground">Progress</span>
            <span className="text-sm text-muted-foreground" data-testid="progress-text">
              {current} / {quiz.length}
            </span>
          </div>
          <Progress value={progress} className="progress-bar" data-testid="progress-bar" />
        </div>

        <Card className="bg-card border border-border rounded-2xl p-8 shadow-2xl animate-fade-in" data-testid="quiz-container">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium" data-testid="question-number">
                Question {current + 1}
              </span>
              <div className="h-px bg-border flex-1"></div>
            </div>
            <h2 className="text-xl md:text-2xl font-semibold leading-relaxed" data-testid="question-text">
              {quiz[current].q}
            </h2>
          </div>

          <div className="space-y-4 mb-8" data-testid="answers-container">
            {quiz[current].a.map((answer, index) => {
              let buttonClass = "answer-button w-full p-4 text-left bg-secondary hover:bg-secondary/80 border border-border rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:opacity-100";
              
              if (answered) {
                if (index === quiz[current].correct) {
                  buttonClass = "answer-button w-full p-4 text-left bg-primary text-primary-foreground border border-border rounded-xl transition-all duration-200 disabled:opacity-100";
                } else if (index === selectedAnswer && index !== quiz[current].correct) {
                  buttonClass = "answer-button w-full p-4 text-left bg-destructive text-destructive-foreground border border-border rounded-xl transition-all duration-200 disabled:opacity-100";
                }
              }

              return (
                <Button
                  key={index}
                  onClick={() => checkAnswer(index)}
                  disabled={answered}
                  className={buttonClass}
                  data-testid={`answer-${index}`}
                  variant="ghost"
                >
                  <div className="flex items-center gap-3 w-full">
                    <span className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1 text-left">{answer}</span>
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="text-center" data-testid="feedback-section">
            <div className="h-16 flex items-center justify-center">
              {feedback && (
                <div 
                  className={`text-lg font-medium transition-all duration-300 ${
                    feedback.isCorrect ? 'animate-pulse-success' : 'animate-shake'
                  }`}
                  data-testid="feedback-message"
                >
                  <div className={feedback.isCorrect ? "text-primary" : "text-destructive"}>
                    {feedback.isCorrect ? (
                      <CheckCircle className="inline mr-2 h-5 w-5" />
                    ) : (
                      <XCircle className="inline mr-2 h-5 w-5" />
                    )}
                    {feedback.message}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground text-sm">
            <Info className="inline mr-2 h-4 w-4" />
            Each question tests your knowledge about Rialo's technology and vision
          </p>
        </div>
      </div>
    </div>
  );
}
