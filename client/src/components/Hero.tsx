import { Button } from "@/components/ui/button";
import { BookOpen, Users, Award, TrendingUp } from "lucide-react";
import heroImage from "@assets/stock_images/modern_office_meetin_a83b6c75.jpg";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Professional learning environment" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/70" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6">
            Transform Your Future with{" "}
            <span className="text-primary">World-Class Certifications</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Unlock your potential with industry-leading certifications in Project Management, Business Analysis, IT Service Management, and more. Join a global community of enthusiastic learners achieving excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="text-base px-8" data-testid="button-browse-courses">
              Browse Courses
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-lg mb-3">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">9+</div>
              <div className="text-sm text-muted-foreground">Courses</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-lg mb-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">10,000+</div>
              <div className="text-sm text-muted-foreground">Students</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-lg mb-3">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">95%</div>
              <div className="text-sm text-muted-foreground">Pass Rate</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-lg mb-3">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">50+</div>
              <div className="text-sm text-muted-foreground">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
