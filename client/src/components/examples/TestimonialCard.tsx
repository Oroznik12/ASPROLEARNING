import TestimonialCard from '../TestimonialCard';
import { mockTestimonials } from '@/lib/mockData';

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TestimonialCard testimonial={mockTestimonials[0]} />
    </div>
  );
}
