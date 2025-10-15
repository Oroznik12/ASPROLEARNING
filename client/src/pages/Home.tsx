import { Link } from "wouter";
import Hero from "@/components/Hero";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { mockCourses } from "@/lib/mockData";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredCourses = mockCourses.slice(0, 6);

  return (
    <div>
      <Hero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4">
            Featured Professional Courses
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our top-rated certification programs designed by industry experts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/courses">
            <Button size="lg" variant="outline" data-testid="button-view-all-courses">
              View All Courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4">
              Why Choose ASPRO Learns?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Expert Instructors</h3>
              <p className="text-muted-foreground">
                Learn from certified professionals with years of industry experience
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">95% Pass Rate</h3>
              <p className="text-muted-foreground">
                Our students consistently achieve excellent results in certification exams
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌍</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Global Recognition</h3>
              <p className="text-muted-foreground">
                Certifications recognized and valued by employers worldwide
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
