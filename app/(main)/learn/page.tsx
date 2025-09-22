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
type Lesson = { id: number; title: string; challenges: Challenge[]; completed: boolean };
function generateLessons(lang: "Spanish"): Lesson[] {
  return [
    {
      id: 1,
      title: "Basics 1",
      completed: false,
      challenges: [
        { id: 101, question: "Which one of these is 'the man'?", options: ["el hombre", "la mujer", "el chico"], answer: "el hombre", completed: false },
        { id: 102, question: "Which one of these is 'the woman'?", options: ["el hombre", "la mujer", "el chico"], answer: "la mujer", completed: false },
        { id: 103, question: "Which one of these is 'the boy'?", options: ["el chico", "el hombre", "la mujer"], answer: "el chico", completed: false },
        { id: 104, question: "Translate: the girl", options: ["la niña", "el chico", "la mujer"], answer: "la niña", completed: false },
        { id: 105, question: "Translate: the robot", options: ["el robot", "el hombre", "la mujer"], answer: "el robot", completed: false },
        { id: 106, question: "Translate: the apple", options: ["la manzana", "el pan", "el queso"], answer: "la manzana", completed: false },
        { id: 107, question: "Match the following (man, woman, boy)", options: ["man → el hombre", "woman → la mujer", "boy → el chico"], answer: "man → el hombre", completed: false },
        { id: 108, question: "True or False: 'la mujer' means 'the woman'", options: ["True", "False"], answer: "True", completed: false },
        { id: 109, question: "Fill in the blank: __ es un robot", options: ["El", "La", "Los"], answer: "El", completed: false },
      ],
    },
    ...Array.from({ length: 2 }, (_, i) => ({
      id: i + 2,
      title: `Lesson ${i + 2}`,
      completed: false,
      challenges: [],
    })),
  ];
}

const mockCourses = [
  {
    id: 1,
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
  activeCourse: { title: "Spanish" },
  hearts: 5,
  points: 0,
};
const mockCourseProgress = { activeLesson: undefined };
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
