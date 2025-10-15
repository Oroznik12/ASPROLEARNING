import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import type { Course } from "@shared/schema";
import { usePrice } from "@/hooks/usePrice";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { convertAndFormat } = usePrice();

  return (
    <Card className="overflow-hidden hover-elevate transition-transform duration-200 hover:scale-[1.02]">
      <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative overflow-hidden">
        {course.imageUrl ? (
          <>
            <img 
              src={course.imageUrl} 
              alt={course.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </>
        ) : (
          <div className="text-6xl opacity-20">📚</div>
        )}
        <Badge className="absolute top-4 right-4 z-10" data-testid={`badge-category-${course.id}`}>
          {course.category}
        </Badge>
      </div>
      <div className="p-6">
        <h3 className="font-serif font-semibold text-xl mb-2" data-testid={`text-course-title-${course.id}`}>
          {course.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2" data-testid={`text-course-description-${course.id}`}>
          {course.shortDescription}
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span className="tabular-nums">{course.enrolledCount.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <BarChart3 className="h-4 w-4" />
            <span>{course.level}</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="font-bold text-2xl text-foreground" data-testid={`text-course-price-${course.id}`}>
            {convertAndFormat(course.price)}
          </div>
          <Link href={`/course/${course.slug}`}>
            <Button size="default" data-testid={`button-view-details-${course.id}`}>
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
