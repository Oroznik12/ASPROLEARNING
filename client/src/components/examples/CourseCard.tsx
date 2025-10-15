import CourseCard from '../CourseCard';
import { mockCourses } from '@/lib/mockData';

export default function CourseCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <CourseCard course={mockCourses[0]} />
    </div>
  );
}
