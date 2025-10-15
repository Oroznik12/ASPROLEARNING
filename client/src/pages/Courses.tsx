import { useState } from "react";
import CourseCard from "@/components/CourseCard";
import { mockCourses } from "@/lib/mockData";
import { Button } from "@/components/ui/button";

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(mockCourses.map((c) => c.category)))];

  const filteredCourses =
    selectedCategory === "All"
      ? mockCourses
      : mockCourses.filter((c) => c.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="font-serif font-bold text-4xl mb-4">All Professional Courses</h1>
        <p className="text-muted-foreground text-lg">
          Explore our comprehensive collection of professional certification courses
        </p>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
