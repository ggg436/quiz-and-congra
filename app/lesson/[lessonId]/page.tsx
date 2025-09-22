import { redirect } from "next/navigation";
import { Quiz } from "../quiz";

type Props = {
  params: {
    lessonId: number;
  };
};

const mockLesson = {
  id: 1,
  challenges: [
    { id: 201, type: "SELECT", question: "Which one of these is 'the man'?", completed: false, challengeOptions: [
      { id: 1, text: "el hombre", correct: true },
      { id: 2, text: "la mujer", correct: false },
      { id: 3, text: "el chico", correct: false },
    ]},
    { id: 202, type: "SELECT", question: "Which one of these is 'the woman'?", completed: false, challengeOptions: [
      { id: 4, text: "la mujer", correct: true },
      { id: 5, text: "el hombre", correct: false },
      { id: 6, text: "el chico", correct: false },
    ]},

    // MATCH: show word pairs; correct ones are marked true (same selection UI reused for demo)
    { id: 206, type: "MATCH", question: "Match the following", completed: false, challengeOptions: [
      { id: 16, text: "man → el hombre", correct: true },
      { id: 17, text: "woman → el chico", correct: false },
      { id: 18, text: "boy → el chico", correct: true },
    ]},

    // TRUE_FALSE
    { id: 207, type: "TRUE_FALSE", question: "'la mujer' means 'the woman'", completed: false, challengeOptions: [
      { id: 19, text: "True", correct: true },
      { id: 20, text: "False", correct: false },
    ]},

    // FILL (simplified as picking the correct completion)
    { id: 208, type: "FILL", question: "__ es un robot", completed: false, challengeOptions: [
      { id: 21, text: "El", correct: true },
      { id: 22, text: "La", correct: false },
      { id: 23, text: "Los", correct: false },
    ]},

    { id: 203, type: "SELECT", question: "Translate: the girl", completed: false, challengeOptions: [
      { id: 7, text: "la niña", correct: true },
      { id: 8, text: "el chico", correct: false },
      { id: 9, text: "la mujer", correct: false },
    ]},
    { id: 204, type: "SELECT", question: "Translate: the robot", completed: false, challengeOptions: [
      { id: 10, text: "el robot", correct: true },
      { id: 11, text: "el hombre", correct: false },
      { id: 12, text: "la mujer", correct: false },
    ]},
    { id: 205, type: "SELECT", question: "Translate: the apple", completed: false, challengeOptions: [
      { id: 13, text: "la manzana", correct: true },
      { id: 14, text: "el pan", correct: false },
      { id: 15, text: "el queso", correct: false },
    ]},
  ],
};

const mockUserProgress = { hearts: 5 };
const mockUserSubscription = { isActive: false };

const LessonIdPage = async ({ params }: Props) => {
  const lesson = mockLesson;
  const userProgress = mockUserProgress;
  const userSubscription = mockUserSubscription;

  if (!lesson || !userProgress) {
    redirect("/learn");
  }

  const initialPercentage = lesson.challenges
    .filter((challenge) => challenge.completed)
    .length / lesson.challenges.length * 100;

  return (
    <Quiz
      initialLessonId={lesson.id}
      initialLessonChallenges={lesson.challenges as any}
      initialHearts={userProgress.hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription as any}
    />
  );
};

export default LessonIdPage;
