import { redirect } from "next/navigation";

import { Quiz } from "./quiz";

const mockLesson = {
  id: 1,
  challenges: [],
};
const mockUserProgress = { hearts: 5 };
const mockUserSubscription = { isActive: false };

const LessonPage = async () => {
  // Use mock data since DB/auth is removed
  const lesson = mockLesson;
  const userProgress = mockUserProgress;
  const userSubscription = mockUserSubscription;

  if (!lesson || !userProgress) {
    redirect("/learn");
  }

  const initialPercentage = 0;

  return (
    <Quiz
      initialLessonId={lesson.id}
      initialLessonChallenges={lesson.challenges}
      initialHearts={userProgress.hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription}
    />
  );
};

export default LessonPage;
