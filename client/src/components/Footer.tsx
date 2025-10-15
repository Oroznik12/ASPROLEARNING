import { Link } from "wouter";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="font-serif font-bold text-xl">ASPRO Learns</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering enthusiastic learners with world-class professional certification training and transformative career advancement opportunities.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/courses" className="text-muted-foreground hover:text-primary transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Popular Courses</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/course/pmp" className="text-muted-foreground hover:text-primary transition-colors">
                  PMP Certification
                </Link>
              </li>
              <li>
                <Link href="/course/cbap" className="text-muted-foreground hover:text-primary transition-colors">
                  CBAP Certification
                </Link>
              </li>
              <li>
                <Link href="/course/psm" className="text-muted-foreground hover:text-primary transition-colors">
                  Scrum Master
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@asprolearns.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Global Training Center</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ASPRO Learns. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
