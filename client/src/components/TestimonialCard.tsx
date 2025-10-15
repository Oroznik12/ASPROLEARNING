import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Testimonial } from "@shared/schema";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const initials = testimonial.studentName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Card className="p-6 border-l-4 border-l-primary">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${
              i < testimonial.rating
                ? "fill-primary text-primary"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
      <div className="relative mb-4">
        <Quote className="absolute -top-2 -left-1 h-8 w-8 text-muted opacity-20" />
        <p className="text-foreground italic pl-6" data-testid={`text-testimonial-comment-${testimonial.id}`}>
          "{testimonial.comment}"
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="font-semibold text-foreground" data-testid={`text-student-name-${testimonial.id}`}>
            {testimonial.studentName}
          </div>
          <div className="text-sm text-muted-foreground" data-testid={`text-student-role-${testimonial.id}`}>
            {testimonial.studentRole}
          </div>
        </div>
      </div>
    </Card>
  );
}
