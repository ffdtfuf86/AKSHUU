# Design Guidelines: JEE/NEET Practice & Rank Estimation Platform

## Design Approach

**Selected Approach:** Design System (Material Design) + Ed-Tech Reference Hybrid
- **Primary Reference:** Khan Academy's clarity + Unacademy's motivational design
- **Design System:** Material Design principles for consistency and information hierarchy
- **Rationale:** Educational tools demand clarity, focus, and trust. The interface should minimize distractions while maintaining motivational elements to keep students engaged.

## Core Design Principles

1. **Clarity First:** Question readability and answer input take priority over decorative elements
2. **Progress Visibility:** Students should always see their learning journey and improvement
3. **Trust & Motivation:** Balance realistic rank estimations with encouraging feedback
4. **Focus Mode:** Distraction-free question-solving experience

## Color Palette

**Light Mode:**
- Primary: 221 83% 53% (Confident blue - trustworthy, academic)
- Primary Dark: 221 83% 45%
- Success: 142 71% 45% (Progress indicators)
- Warning: 38 92% 50% (Rank warnings, study reminders)
- Error: 0 84% 60% (Incorrect answers)
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 222 47% 11%
- Text Secondary: 215 16% 47%

**Dark Mode:**
- Primary: 221 83% 63%
- Background: 222 47% 11%
- Surface: 217 33% 17%
- Text Primary: 210 40% 98%
- Text Secondary: 217 20% 70%

## Typography

**Font Families:**
- Headings: 'Inter', sans-serif (weights: 600, 700)
- Body: 'Inter', sans-serif (weights: 400, 500)
- Questions/Math: 'JetBrains Mono', monospace (for formulas/code if needed)

**Scale:**
- Hero/H1: text-5xl md:text-6xl font-bold
- H2: text-3xl md:text-4xl font-semibold
- H3: text-2xl font-semibold
- Body Large: text-lg
- Body: text-base
- Small: text-sm

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 3, 4, 6, 8, 12, 16, 20
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-4 to gap-6
- Container max-width: max-w-7xl for dashboard, max-w-4xl for question interface

## Component Library

### Navigation
- **Top Bar:** Sticky header with logo, study streak counter, profile avatar
- **Sidebar (Dashboard):** Collapsible on mobile, persistent on desktop with Today's Practice, Question History, Rank Tracker, Profile

### Core Components

**Question Card:**
- Clean white/dark surface with subtle shadow
- Question number badge (top-left)
- Topic tag (small, colored chip)
- Large, readable question text
- Radio buttons or input fields for answers
- Next/Submit button (bottom-right)

**Score Display:**
- Large circular progress indicator showing score percentage
- Breakdown: Correct/Incorrect/Skipped counts
- Estimated rank range in prominent typography
- Disclaimer text in smaller, muted style

**Topic Input Box:**
- Auto-complete dropdown with popular topics
- Multi-select chips for multiple topics
- Generate Questions button (primary CTA)
- Suggestion: "e.g., Thermodynamics, Kinematics, Organic Chemistry"

**Dashboard Cards:**
- Study Streak: Calendar heatmap visualization
- Today's Practice: Quick start card with topic input
- Recent Scores: Line chart showing progress
- Rank Estimation: Gauge chart with confidence interval

**Landing Page Sections:**
1. **Hero:** Bold headline "Master JEE/NEET Through Daily Practice" + topic input demo + large hero image showing students studying
2. **How It Works:** 3-step process (Input Topic → Solve Questions → Track Rank)
3. **Features:** Grid showcasing AI question generation, instant scoring, rank estimation
4. **Social Proof:** Success stories with estimated vs actual rank comparisons
5. **CTA Section:** "Start Your Practice Journey Today"

### Forms
- Material Design floating labels
- Clear validation states (border color changes)
- Helper text below inputs
- Primary action buttons (solid) vs secondary (outline)

### Data Displays
- **Tables:** Clean borders, alternating row colors, sortable headers
- **Charts:** Use Chart.js with brand colors, subtle gridlines
- **Progress Bars:** Rounded, gradient fill from primary to primary-dark

## Images

**Hero Section:** Large, inspiring image (1920x800px) showing diverse students studying together, placed behind semi-transparent overlay with hero text overlay. Image should convey focus, determination, and success.

**Feature Illustrations:** Simple, flat-design icons representing AI generation, scoring, and rank tracking. Use primary color scheme.

**Social Proof:** Student testimonial photos (circular avatars, 120x120px) with authentic feel.

## Interaction Patterns

**Question Flow:**
1. Fade-in animation for each new question (subtle, 200ms)
2. Answer selection provides immediate visual feedback (border highlight)
3. Submit triggers score calculation with loading state
4. Results appear with satisfying reveal animation

**Motivational Elements:**
- Confetti animation on achieving high scores (80%+)
- Progress badges unlock with visual celebration
- Study streak flames for consecutive days

**Rank Estimation:**
- Range slider visualization showing position
- Clear disclaimer card with info icon
- Contextual tooltips explaining calculation methodology

## Accessibility & Responsiveness

- High contrast ratios (WCAG AAA for text)
- Focus indicators on all interactive elements
- Mobile-first responsive design
- Question interface optimized for mobile (single column, large touch targets)
- Dark mode with proper contrast preservation
- Skip navigation links for keyboard users

## Critical Features

**Dashboard:** Comprehensive layout with sidebar navigation, quick stats cards (streak, total questions, avg score), recent activity feed, and prominent "Start Practice" CTA

**Profile Page:** Student stats, learning history calendar, subject-wise performance breakdown, goal setting section, achievement badges

**Question Interface:** Distraction-free full-screen mode option, timer (top-right), question navigator (numbered dots), pause/resume functionality

This design creates a trustworthy, motivating environment that helps JEE/NEET students practice effectively while providing realistic rank estimations to guide their preparation journey.