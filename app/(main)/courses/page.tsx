// import { getCourses, getUserProgress } from "@/db/queries";

import { List } from "./list";

const mockCourses = [
  { id: 1, title: "Nepali", imageSrc: "/np.svg" },
  { id: 2, title: "English", imageSrc: "/en.svg" },
  { id: 3, title: "Spanish", imageSrc: "/es.svg" },
];
const mockUserProgress = { activeCourseId: 1 };

const CoursesPage = async () => {
  // Use mock data since DB/auth is removed
  const courses = mockCourses;
  const userProgress = mockUserProgress;

  return (
    <div className="h-full max-w-[912px] px-3 mx-auto">
      <h1 className="text-2xl font-bold text-neutral-700">
        Language Courses
      </h1>
      <List
        courses={courses}
        activeCourseId={userProgress?.activeCourseId}
      />
    </div>
  );
};

export default CoursesPage;
