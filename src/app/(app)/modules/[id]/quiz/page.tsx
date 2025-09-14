"use client";

import { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { modules } from "@/lib/data";
import { CheckCircle, XCircle, RotateCw } from "lucide-react";

export default function QuizPage() {
  const params = useParams();
  const moduleId = Array.isArray(params.id) ? params.id[0] : params.id;
  const module = modules.find((m) => m.id === moduleId);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!module) {
    notFound();
  }

  const quiz = module.quiz;
  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  const handleNext = () => {
    if (selectedAnswer === currentQuestion.answer) {
      setScore(score + 1);
    }
    setSelectedAnswer(null);

    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
  }

  if (isFinished) {
    return (
      <div className="flex justify-center items-center h-full">
        <Card className="w-full max-w-lg text-center shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Quiz Completed!</CardTitle>
            <CardDescription>You have completed the quiz for {module.title}.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="text-6xl font-bold text-primary">{Math.round((score / quiz.questions.length) * 100)}%</div>
            <p className="text-lg">
              You answered {score} out of {quiz.questions.length} questions correctly.
            </p>
             <div className="flex justify-center items-center gap-2">
                {score/quiz.questions.length > 0.7 ? <CheckCircle className="h-10 w-10 text-green-500" /> : <XCircle className="h-10 w-10 text-destructive" />}
                <p className="font-semibold text-xl">{score/quiz.questions.length > 0.7 ? "Excellent Work!" : "Needs Improvement"}</p>
             </div>
          </CardContent>
          <CardFooter className="flex justify-center gap-4">
            <Button onClick={handleRestart} variant="outline">
                <RotateCw className="mr-2 h-4 w-4"/>
                Try Again
            </Button>
            <Button asChild>
              <Link href="/modules">Back to Modules</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-center">{module.title} Quiz</CardTitle>
          <CardDescription className="text-center">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </CardDescription>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-lg font-semibold">{currentQuestion.question}</p>
            <RadioGroup
              value={selectedAnswer || ""}
              onValueChange={setSelectedAnswer}
            >
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="text-base">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button onClick={handleNext} disabled={!selectedAnswer}>
            {currentQuestionIndex < quiz.questions.length - 1 ? "Next" : "Finish"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
