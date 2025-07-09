"use client";

import { useEffect, useState } from "react";
import { redirect } from "next/navigation";

import { Promo } from "@/components/promo";
import { Quests } from "@/components/quests";
import { FeedWrapper } from "@/components/feed-wrapper";
import { UserProgress } from "@/components/user-progress";
import { StickyWrapper } from "@/components/sticky-wrapper";

import { Unit } from "./unit";
import { Header } from "./header";

// Helper to generate lessons with demo questions
type Challenge = { id: number; question: string; options: string[]; answer: string; completed: boolean };
type Lesson = { id: number; title: string; challenges: Challenge[] };
function generateLessons(lang: "Nepali" | "English" | "Spanish"): Lesson[] {
  return [
    {
      id: 1,
      title: "Lesson 1",
      challenges: [],
    },
    ...Array.from({ length: 5 }, (_, i) => ({
      id: i + 2,
      title: `Lesson ${i + 2}`,
      challenges: [],
    })),
  ];
}

const mockCourses = [
  {
    id: 1,
    title: "Nepali",
    units: [
      {
        id: 1,
        order: 1,
        description: "Learn the basics of Nepali in Unit 1",
        title: "Unit 1",
        lessons: generateLessons("Nepali"),
      },
    ],
  },
  {
    id: 2,
    title: "English",
    units: [
      {
        id: 1,
        order: 1,
        description: "Learn the basics of English in Unit 1",
        title: "Unit 1",
        lessons: generateLessons("English"),
      },
    ],
  },
  {
    id: 3,
    title: "Spanish",
    units: [
      {
        id: 1,
        order: 1,
        description: "Learn the basics of Spanish in Unit 1",
        title: "Unit 1",
        lessons: generateLessons("Spanish"),
      },
    ],
  },
];

const mockUserProgress = {
  activeCourse: { title: "Nepali" },
  hearts: 5,
  points: 0,
};
const mockCourseProgress = { activeLesson: null };
const mockLessonPercentage = 0;
const mockUserSubscription = { isActive: false };

const LearnPage = () => {
  const [selectedCourseId, setSelectedCourseId] = useState(1);
  const [userProgress, setUserProgress] = useState(mockUserProgress);
  const [units, setUnits] = useState(mockCourses[0].units);

  // Helper to update course state from localStorage
  const updateCourseFromStorage = () => {
    const stored = window.localStorage.getItem("selectedCourseId");
    const id = stored ? Number(stored) : 1;
    setSelectedCourseId(id);
    const selectedCourse = mockCourses.find(c => c.id === id) || mockCourses[0];
    setUserProgress({ ...mockUserProgress, activeCourse: { title: selectedCourse.title } });
    setUnits(selectedCourse.units);
  };

  useEffect(() => {
    updateCourseFromStorage();
    // Listen for localStorage changes (e.g., from other tabs)
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "selectedCourseId") {
        updateCourseFromStorage();
      }
    };
    window.addEventListener("storage", handleStorage);
    // Optionally, listen for focus to re-sync
    window.addEventListener("focus", updateCourseFromStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", updateCourseFromStorage);
    };
  }, []);

  const courseProgress = mockCourseProgress;
  const lessonPercentage = mockLessonPercentage;
  const userSubscription = mockUserSubscription;

  if (!userProgress || !userProgress.activeCourse) {
    if (typeof window !== "undefined") window.location.href = "/courses";
    return null;
  }

  if (!courseProgress) {
    if (typeof window !== "undefined") window.location.href = "/courses";
    return null;
  }

  const isPro = !!userSubscription?.isActive;

  return (
    <div className="flex flex-row-reverse gap-[48px] px-6">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={isPro}
        />
        {!isPro && <Promo />}
        <Quests points={userProgress.points} />
      </StickyWrapper>
      <FeedWrapper>
        <Header title={userProgress.activeCourse.title} />
        {units.map((unit: any) => (
          <div key={unit.id} className="mb-10">
            <Unit
              id={unit.id}
              order={unit.order}
              description={unit.description}
              title={unit.title}
              lessons={unit.lessons}
              activeLesson={courseProgress.activeLesson}
              activeLessonPercentage={lessonPercentage}
            />
          </div>
        ))}
      </FeedWrapper>
    </div>
  );
};

export default LearnPage;
