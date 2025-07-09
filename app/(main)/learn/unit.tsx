import { useState } from "react";
import { lessons, units } from "@/db/schema"

import { UnitBanner } from "./unit-banner";
import { LessonButton } from "./lesson-button";

type Props = {
  id: number;
  order: number;
  title: string;
  description: string;
  lessons: (typeof lessons.$inferSelect & {
    completed: boolean;
  })[];
  activeLesson: typeof lessons.$inferSelect & {
    unit: typeof units.$inferSelect;
  } | undefined;
  activeLessonPercentage: number;
};

export const Unit = ({
  id,
  order,
  title,
  description,
  lessons,
  activeLesson,
  activeLessonPercentage,
}: Props) => {
  const [showQuestionsForLesson, setShowQuestionsForLesson] = useState<number | null>(null);

  return (
    <>
      <UnitBanner title={title} description={description} />
      <div className="flex items-center flex-col relative">
        {lessons.map((lesson, index) => {
          const isCurrent = lesson.id === activeLesson?.id;
          const isLocked = !lesson.completed && !isCurrent;
          const isFirst = index === 0;

          return (
            <div key={lesson.id}>
              <div onClick={() => {
                if (isFirst && !isLocked) setShowQuestionsForLesson(lesson.id);
              }}>
                <LessonButton
                  id={lesson.id}
                  index={index}
                  totalCount={lessons.length - 1}
                  current={isCurrent}
                  locked={isLocked}
                  percentage={activeLessonPercentage}
                />
              </div>
              {showQuestionsForLesson === lesson.id && isFirst && (
                <div className="mt-4 p-4 bg-white rounded shadow">
                  <h2 className="font-bold mb-2">Questions</h2>
                  {lesson.challenges && lesson.challenges.length > 0 ? (
                    <ul>
                      {lesson.challenges.map((q) => (
                        <li key={q.id} className="mb-2">
                          <div className="font-semibold">{q.question}</div>
                          <div className="ml-4">Options: {q.options.join(", ")}</div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div>No questions for this lesson.</div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};
