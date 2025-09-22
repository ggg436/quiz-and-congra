import { useState } from "react";
// DB schema removed; use local types

import { UnitBanner } from "./unit-banner";
import { LessonButton } from "./lesson-button";

// Local shapes for lessons/units used in UI
type LocalChallenge = { id: number; question: string; options: string[] };
type LocalLesson = { id: number; title: string; completed: boolean; challenges?: LocalChallenge[] };

type Props = {
	id: number;
	order: number;
	title: string;
	description: string;
	lessons: LocalLesson[];
	activeLesson: LocalLesson & { unit?: { id: number } } | undefined;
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
				{lessons.map((lesson: LocalLesson, index: number) => {
					const isCurrent = index === 0; // make first lesson the current one
					const isLocked = false; // unlock first lesson for demo
					const isFirst = index === 0;

					return (
						<div key={lesson.id}>
							<div onClick={() => {
								if (isFirst) setShowQuestionsForLesson(lesson.id);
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
											{lesson.challenges.map((q: LocalChallenge) => (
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
