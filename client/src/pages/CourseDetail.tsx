import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import EnrollmentStats from "@/components/EnrollmentStats";
import TestimonialCard from "@/components/TestimonialCard";
import { mockCourses, mockTestimonials } from "@/lib/mockData";
import { Clock, BarChart3, CheckCircle2, BookOpen } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePrice } from "@/hooks/usePrice";
import { ENROLLMENT_URL } from "@/config/enrollment";

export default function CourseDetail() {
  const [, params] = useRoute("/course/:slug");
  const course = mockCourses.find((c) => c.slug === params?.slug);
  const { convertAndFormat } = usePrice();

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-2xl font-bold">Course not found</h1>
      </div>
    );
  }

  const courseTestimonials = mockTestimonials.filter((t) => t.courseId === course.id);

  const learningOutcomes = [
    "Master all key concepts and frameworks for certification",
    "Practice with real-world scenarios and case studies",
    "Access comprehensive study materials and resources",
    "Prepare effectively for the certification exam",
    "Gain practical skills applicable to your career",
  ];

  const curriculum = [
    {
      title: "Module 1: Fundamentals",
      description: "Introduction to core concepts and foundational knowledge",
    },
    {
      title: "Module 2: Advanced Techniques",
      description: "Deep dive into advanced methodologies and best practices",
    },
    {
      title: "Module 3: Practical Application",
      description: "Hands-on exercises and real-world case studies",
    },
    {
      title: "Module 4: Exam Preparation",
      description: "Practice tests and exam strategies for certification success",
    },
  ];

  return (
    <div>
      <div className="bg-gradient-to-br from-primary/10 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Badge className="mb-4" data-testid="badge-course-category">
                {course.category}
              </Badge>
              <h1 className="font-serif font-bold text-4xl mb-4" data-testid="text-course-title">
                {course.title}
              </h1>
              
              {course.imageUrl && (
                <div className="mb-6 rounded-lg overflow-hidden">
                  <img 
                    src={course.imageUrl} 
                    alt={course.title}
                    className="w-full h-64 object-cover"
                    data-testid="img-course-detail"
                  />
                </div>
              )}
              
              <p className="text-lg text-muted-foreground mb-6" data-testid="text-course-description">
                {course.fullDescription}
              </p>
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-semibold">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">Level:</span>
                  <span className="font-semibold">{course.level}</span>
                </div>
              </div>
            </div>

            <div>
              <Card className="p-6 sticky top-20">
                <div className="text-3xl font-bold mb-6" data-testid="text-course-price">
                  {convertAndFormat(course.price)}
                </div>
                <EnrollmentStats enrolledCount={course.enrolledCount} />
                <Button 
                  className="w-full mt-6" 
                  size="lg" 
                  data-testid="button-enroll-now"
                  asChild
                >
                  <a href={`${ENROLLMENT_URL}?course=${course.slug}`} target="_blank" rel="noopener noreferrer">
                    Enroll Now
                  </a>
                </Button>
                <p className="text-center text-sm text-muted-foreground mt-4">
                  30-day money-back guarantee
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="font-serif font-bold text-2xl mb-6 flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                What You'll Learn
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-chart-3 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{outcome}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-serif font-bold text-2xl mb-6 flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                Course Curriculum
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {curriculum.map((module, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger data-testid={`accordion-module-${index + 1}`}>
                      {module.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">{module.description}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {courseTestimonials.length > 0 && (
              <section>
                <h2 className="font-serif font-bold text-2xl mb-6">Student Reviews</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courseTestimonials.map((testimonial) => (
                    <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                  ))}
                </div>
              </section>
            )}
          </div>

          <div>
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Course Includes</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-chart-3 flex-shrink-0" />
                  <span>Lifetime access to course materials</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-chart-3 flex-shrink-0" />
                  <span>Expert instructor support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-chart-3 flex-shrink-0" />
                  <span>Practice exams and quizzes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-chart-3 flex-shrink-0" />
                  <span>Certificate of completion</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-chart-3 flex-shrink-0" />
                  <span>Mobile and desktop access</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>

      <div className="bg-primary text-primary-foreground py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif font-bold text-3xl mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join {course.enrolledCount.toLocaleString()} enthusiastic learners who have already started their journey with this course
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="text-base px-8" 
            data-testid="button-enroll-footer"
            asChild
          >
            <a href={`${ENROLLMENT_URL}?course=${course.slug}`} target="_blank" rel="noopener noreferrer">
              Start Learning Today
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
