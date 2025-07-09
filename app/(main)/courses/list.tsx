"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { Card } from "./card";

type Course = {
  id: number;
  title: string;
  imageSrc: string;
};

type Props = {
  courses: Course[];
  activeCourseId?: number;
};

export const List = ({ courses, activeCourseId }: Props) => {
  const router = useRouter();
  const [selectedCourseId, setSelectedCourseId] = useState<number | undefined>(activeCourseId);

  useEffect(() => {
    // On mount, load from localStorage if available
    const stored = window.localStorage.getItem("selectedCourseId");
    if (stored) setSelectedCourseId(Number(stored));
  }, []);

  const onClick = (id: number) => {
    setSelectedCourseId(id);
    window.localStorage.setItem("selectedCourseId", String(id));
    router.push("/learn");
  };

  return (
    <div className="pt-6 grid grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
      {courses.map((course) => (
        <Card
          key={course.id}
          id={course.id}
          title={course.title}
          imageSrc={course.imageSrc}
          onClick={onClick}
          active={selectedCourseId === course.id}
        />
      ))}
    </div>
  );
};
