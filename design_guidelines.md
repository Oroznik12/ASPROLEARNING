# Design Guidelines: Professional Courses Platform

## Design Approach: Professional Education Design System

**Selected Approach**: Hybrid approach combining **Material Design** principles with professional education industry patterns inspired by Coursera and LinkedIn Learning.

**Justification**: Professional certification courses require credibility, clear information hierarchy, and trust-building elements. The design should convey expertise while maintaining accessibility and conversion focus.

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**:
- Primary: 217 91% 60% (Professional blue - trust and expertise)
- Primary Dark: 217 91% 45%
- Background: 220 13% 13%
- Surface: 220 13% 18%
- Surface Elevated: 220 13% 22%
- Text Primary: 0 0% 98%
- Text Secondary: 220 9% 70%
- Success (Enrollment): 142 76% 36%
- Accent (CTA): 32 95% 57% (Warm orange for conversion)

**Light Mode**:
- Primary: 217 91% 55%
- Background: 0 0% 100%
- Surface: 220 14% 96%
- Surface Elevated: 0 0% 100%
- Text Primary: 220 13% 18%
- Text Secondary: 220 9% 46%

### B. Typography

**Font Stack**: 
- Primary: 'Inter' (Google Fonts) - body text and UI
- Headings: 'Outfit' (Google Fonts) - modern, professional

**Hierarchy**:
- Hero Heading: text-5xl/text-6xl font-bold (Outfit)
- Course Title: text-3xl/text-4xl font-bold
- Section Heading: text-2xl/text-3xl font-semibold
- Body: text-base/text-lg (Inter)
- Small Text: text-sm
- Stats/Numbers: text-4xl font-bold tabular-nums

### C. Layout System

**Spacing Primitives**: Consistent use of Tailwind units: 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 (mobile), p-8 (desktop)
- Section spacing: py-16 (mobile), py-24 (desktop)
- Card gaps: gap-6 to gap-8
- Container: max-w-7xl mx-auto px-4

**Grid Patterns**:
- Course Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Feature Grid: grid-cols-1 md:grid-cols-3
- Testimonials: grid-cols-1 md:grid-cols-2 gap-6

### D. Component Library

**Navigation**:
- Sticky header with backdrop blur (backdrop-blur-lg bg-surface/90)
- Logo left, course categories center, CTA button right
- Mobile: Hamburger menu with smooth slide-in

**Hero Section** (80vh):
- Large professional image showing learning environment (classroom/online learning)
- Overlay gradient (from-background/90 to-background/60)
- Centered headline + subheadline + dual CTA (primary "Browse Courses" + outline "Learn More")
- Trust indicators below: "10,000+ Professionals Certified" with icons

**Course Cards**:
- Elevated surface (shadow-lg) with hover lift (hover:scale-105 transition)
- Course image/icon top (h-48 object-cover)
- Badge for certification type (PMP, CBAP etc.) - absolute top-right
- Title, brief description (line-clamp-2)
- Bottom row: Duration icon + Students enrolled count + Price
- CTA button: "View Details" (w-full)

**Course Detail Page Structure**:
1. Course Hero: Image + title + enrollment count (large) + CTA
2. Overview Section: 2-column (70/30) - Details left, Quick Info card right (duration, level, certification)
3. Learning Outcomes: Checkmark list in 2 columns
4. Curriculum Accordion: Expandable modules
5. Testimonials Grid: 3 columns with star ratings, student name/title, photo
6. FAQ Accordion
7. Final CTA Section: Centered with urgency ("Join 1,247 students enrolled this month")

**Testimonial Cards**:
- White/surface background
- 5-star rating top
- Quote text (italic, text-lg)
- Avatar + Name + Course + Date
- Border-l-4 border-primary accent

**Enrollment Counter**:
- Prominent display: "🎓 1,247 students enrolled"
- Real-time feel with animated number (count-up effect)
- Placed near CTAs for social proof

**CTA Buttons**:
- Primary: bg-accent text-white px-8 py-4 rounded-lg font-semibold
- Outline (on images): border-2 border-white text-white backdrop-blur-md bg-white/10
- Hover: All buttons have built-in subtle lift + brightness

**Stats Section**:
- 4-column grid on desktop (stacks mobile)
- Large numbers (text-5xl) above labels
- Icons from Heroicons
- Items: Courses, Students, Countries, Success Rate

### E. Animations

**Minimal, Purposeful Only**:
- Enrollment counter: Count-up animation on scroll into view
- Course cards: Subtle hover lift (transform scale)
- Page transitions: Simple fade-in
- NO: Complex scroll animations, parallax, or loading spinners

---

## Images

**Hero Image**: Large, inspiring professional learning environment - modern office/classroom with diverse professionals engaged in training. Alternative: Abstract geometric pattern representing growth/learning.

**Course Cards**: Category-specific imagery or icons representing each certification (use high-quality stock photos or professional illustrations)

**Testimonial Photos**: Professional headshots (circular avatars, 64x64px)

**Trust Badges**: Company logos of organizations hiring certified professionals (grayscale with hover color)

---

## Key Patterns

**Information Hierarchy**: Course details prioritize: Certification badge → Title → Social proof (enrolled count) → Description → CTA

**Conversion Focus**: Multiple CTAs throughout pages, always visible enrollment numbers, urgency indicators ("Limited seats"), trust signals (company logos, ratings)

**Accessibility**: Minimum contrast ratio 4.5:1, focus rings on all interactive elements, semantic HTML structure

**Responsive Breakpoints**: Mobile-first, key breaks at md (768px) and lg (1024px)