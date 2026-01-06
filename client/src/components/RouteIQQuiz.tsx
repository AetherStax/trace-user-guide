import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { CheckCircle2, XCircle, Award, RefreshCw, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

const QUESTIONS = [
  {
    id: 1,
    question: "What is the most important step before leaving the office?",
    options: [
      "Check your email",
      "Sync your route while on Wi-Fi",
      "Call all your prospects",
      "Turn off your phone's GPS"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which route optimization method is recommended for most days?",
    options: [
      "Shortest Distance (saves fuel)",
      "Fastest Time (avoids traffic)",
      "Alphabetical Order",
      "Random Order"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Can you create a NEW route while offline?",
    options: [
      "Yes, anytime",
      "Only if you have cached maps",
      "No, you need an internet connection",
      "Yes, but only for one stop"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "How do you add a surprise stop in the middle of your active route?",
    options: [
      "You have to delete the route and start over",
      "Call the manager to add it",
      "Use the 'Near Me' feature and tap 'Add to Route'",
      "Write it on a piece of paper"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Who can view the live location of the team?",
    options: [
      "Everyone on the team",
      "Only the System Administrator",
      "Only users with the 'Territory Manager' profile",
      "No one, it's private"
    ],
    correctAnswer: 2
  }
];

export function RouteIQQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);

  const handleOptionSelect = (index: number) => {
    if (isAnswerChecked) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === QUESTIONS[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
      if (currentQuestion === QUESTIONS.length - 1) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
    setIsAnswerChecked(true);
  };

  const handleNext = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswerChecked(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswerChecked(false);
  };

  if (showResult) {
    const passed = score >= 4;
    return (
      <Card className="w-full max-w-2xl mx-auto border-2 border-slate-100 shadow-lg">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 bg-slate-50 p-4 rounded-full w-20 h-20 flex items-center justify-center">
            {passed ? (
              <Award className="w-10 h-10 text-yellow-500" />
            ) : (
              <RefreshCw className="w-10 h-10 text-slate-400" />
            )}
          </div>
          <CardTitle className="text-3xl font-bold text-slate-900">
            {passed ? "Congratulations!" : "Keep Learning!"}
          </CardTitle>
          <CardDescription className="text-lg mt-2">
            You scored {score} out of {QUESTIONS.length}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center pb-8">
          {passed ? (
            <div className="space-y-4">
              <p className="text-slate-600">
                You have demonstrated a solid understanding of RouteIQ workflows.
                You are now officially <strong>RouteIQ Certified</strong>!
              </p>
              <div className="p-6 bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-100 rounded-xl inline-block mx-auto mt-4">
                <div className="flex flex-col items-center gap-2">
                  <Award className="w-16 h-16 text-yellow-500" />
                  <span className="font-bold text-xl text-yellow-700">RouteIQ Certified</span>
                  <span className="text-sm text-yellow-600">{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-600">
              You need at least 4 correct answers to get certified. Review the guide and try again!
            </p>
          )}
        </CardContent>
        <CardFooter className="justify-center pb-8">
          <Button onClick={handleRetry} variant={passed ? "outline" : "default"} size="lg">
            {passed ? "Take Quiz Again" : "Try Again"}
          </Button>
        </CardFooter>
      </Card>
    );
  }

  const question = QUESTIONS[currentQuestion];

  return (
    <Card className="w-full max-w-2xl mx-auto border-none shadow-md bg-white">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-slate-500">
            Question {currentQuestion + 1} of {QUESTIONS.length}
          </span>
          <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
            Score: {score}
          </span>
        </div>
        <CardTitle className="text-xl font-bold text-slate-900 leading-tight">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options.map((option, index) => {
          let optionClass = "w-full justify-start text-left h-auto py-4 px-4 border-2 hover:bg-slate-50";
          let icon = null;

          if (isAnswerChecked) {
            if (index === question.correctAnswer) {
              optionClass = "w-full justify-start text-left h-auto py-4 px-4 border-2 border-green-500 bg-green-50 text-green-700";
              icon = <CheckCircle2 className="w-5 h-5 ml-auto text-green-600" />;
            } else if (index === selectedOption) {
              optionClass = "w-full justify-start text-left h-auto py-4 px-4 border-2 border-red-200 bg-red-50 text-red-700";
              icon = <XCircle className="w-5 h-5 ml-auto text-red-500" />;
            } else {
              optionClass = "w-full justify-start text-left h-auto py-4 px-4 border-2 border-slate-100 opacity-50";
            }
          } else if (selectedOption === index) {
            optionClass = "w-full justify-start text-left h-auto py-4 px-4 border-2 border-primary bg-primary/5";
          } else {
            optionClass = "w-full justify-start text-left h-auto py-4 px-4 border-2 border-slate-100";
          }

          return (
            <Button
              key={index}
              variant="ghost"
              className={optionClass}
              onClick={() => handleOptionSelect(index)}
              disabled={isAnswerChecked}
            >
              <span className="mr-2 font-bold text-slate-500">{String.fromCharCode(65 + index)}.</span>
              <span className="text-slate-900 font-medium">{option}</span>
              {icon}
            </Button>
          );
        })}
      </CardContent>
      <CardFooter className="pt-2 pb-6 flex justify-end">
        {!isAnswerChecked ? (
          <Button 
            onClick={handleCheckAnswer} 
            disabled={selectedOption === null}
            className="w-full sm:w-auto"
          >
            Check Answer
          </Button>
        ) : (
          <Button onClick={handleNext} className="w-full sm:w-auto">
            {currentQuestion < QUESTIONS.length - 1 ? (
              <>Next Question <ArrowRight className="ml-2 w-4 h-4" /></>
            ) : (
              "See Results"
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
