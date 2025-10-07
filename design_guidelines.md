# Design Guidelines for OmniServe Platform

## Design Approach: Reference-Based
**Primary References:** Swiggy (food delivery UI), Uber (real-time tracking), Airbnb (service cards), Linear (clean dashboard aesthetics)

**Design Philosophy:** Modern service marketplace with emphasis on clarity, speed of interaction, and trust-building through visual hierarchy and real-time feedback.

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 220 95% 50% (vibrant blue for CTAs and active states)
- Background: 0 0% 100% (pure white)
- Surface: 220 15% 97% (light gray for cards)
- Text Primary: 220 20% 10% (near black)
- Text Secondary: 220 10% 45% (medium gray)
- Success: 142 76% 36% (order confirmation, status)
- Warning: 38 92% 50% (pending states)
- Border: 220 13% 91% (subtle dividers)

**Dark Mode:**
- Primary: 220 95% 55% (slightly lighter blue)
- Background: 222 47% 11% (deep navy-gray)
- Surface: 217 33% 17% (elevated card backgrounds)
- Text Primary: 210 40% 98% (near white)
- Text Secondary: 215 16% 65% (muted gray)
- Success: 142 70% 45% 
- Warning: 38 90% 60%
- Border: 217 20% 25%

**Accent Colors:**
- Food Category: 15 80% 50% (warm orange)
- Home Services: 262 52% 47% (purple)
- Grocery: 142 71% 45% (green)

---

### B. Typography

**Font Families:**
- Primary: 'Inter' (UI elements, body text, cards)
- Display: 'Cal Sans' or 'Inter' with font-weight-700 (hero headlines)
- Monospace: 'JetBrains Mono' (order IDs, tracking codes)

**Type Scale:**
- Hero: text-5xl font-bold (48px)
- Page Heading: text-3xl font-semibold (30px)
- Section Heading: text-2xl font-semibold (24px)
- Card Title: text-lg font-medium (18px)
- Body: text-base (16px)
- Small: text-sm (14px)
- Caption: text-xs (12px)

---

### C. Layout System

**Spacing Primitives:** Use tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 or p-6
- Section spacing: py-16 or py-20
- Card gaps: gap-4 or gap-6
- Tight spacing: space-y-2
- Comfortable spacing: space-y-4

**Grid System:**
- Service cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Categories: grid-cols-2 md:grid-cols-4
- Dashboard layout: Two-column (sidebar + main content)
- Max container width: max-w-7xl

---

### D. Component Library

**Navigation:**
- Fixed header with backdrop-blur-md bg-white/80 (light) or bg-surface/80 (dark)
- Logo left, navigation center, user menu + cart right
- Mobile: Hamburger menu with slide-in drawer
- Height: h-16
- Shadow: shadow-sm with border-b

**Service Cards:**
- Rounded corners: rounded-xl
- Hover effect: hover:shadow-lg transition-shadow duration-200
- Image aspect ratio: aspect-video (16:9)
- Badge for category type (top-right, absolute positioning)
- Service name: font-semibold text-lg
- Location & rating below name
- Price display: prominent, font-medium
- CTA button: full-width at bottom

**Order Tracking:**
- Stepper component with 4 stages (Pending → Confirmed → In Progress → Delivered)
- Active step: primary color with pulse animation
- Completed steps: success color with checkmark icon
- Timeline with connecting lines between steps
- Real-time status badge with dot indicator (animate-pulse for active orders)

**AI Recommendation Section:**
- Distinct background color (surface color)
- Icon: sparkle or brain icon (Heroicons)
- Rounded border: border-2 border-primary/20
- Suggestion cards with subtle hover effect
- "Powered by AI" badge

**Authentication Forms:**
- Centered card layout: max-w-md mx-auto
- Input fields: h-12 with focus:ring-2 focus:ring-primary
- Password toggle icon (eye/eye-off)
- Face login button with camera icon
- Social login divider with "or continue with"
- Error messages: text-sm text-red-500 with icon

**Dashboard Layout:**
- Left sidebar: w-64, sticky positioning
- Navigation items with icons (Heroicons)
- Active state: bg-primary/10 text-primary with left border indicator
- Main content: flex-1 with p-6 or p-8
- Stats cards grid at top: grid-cols-1 md:grid-cols-3 gap-6

**Buttons:**
- Primary: bg-primary text-white hover:bg-primary/90
- Secondary: bg-surface hover:bg-surface/80
- Outline: border-2 border-primary text-primary hover:bg-primary/5
- Heights: h-10 (default), h-12 (prominent), h-8 (compact)
- Rounded: rounded-lg
- Icon buttons: square aspect ratio, p-2

**Category Tabs/Pills:**
- Horizontal scroll on mobile
- Active tab: bg-primary text-white
- Inactive: bg-surface hover:bg-surface/80
- Rounded: rounded-full
- Padding: px-6 py-2

---

### E. Interactions & Animations

**Micro-interactions:**
- Button clicks: scale-95 on active
- Card hover: hover:-translate-y-1 transition-transform
- Loading states: animate-pulse for skeletons
- Success actions: brief scale-110 then scale-100 animation
- Real-time updates: slide-in-right animation for new notifications

**Page Transitions:**
- Minimal: fade-in on route change
- Loading indicators: spinner with primary color

**Real-time Indicators:**
- Order status changes: toast notification (top-right, slide-in)
- New service available: subtle badge animation on category tab
- Socket connection status: small indicator in header (green dot = connected)

---

### F. Images

**Hero Section:**
- Full-width hero with split layout (50/50)
- Left: Headline + description + dual CTAs
- Right: Hero image showing diverse services (food, home repair, grocery delivery)
- Image style: Modern illustration or high-quality photography with slight overlay
- Height: min-h-[500px] md:min-h-[600px]

**Service Card Images:**
- Use category-specific placeholder images or service logos
- Food: appetizing dish photos
- Home services: tools/professional at work
- Grocery: fresh produce/pantry items
- Fallback: gradient background with category icon

**Dashboard/Empty States:**
- Illustration for "no orders yet"
- Illustration for "AI suggestions loading"
- Simple, friendly style (similar to Notion empty states)

---

### G. Responsive Behavior

**Breakpoints:**
- Mobile: Base styles (< 768px)
- Tablet: md: (768px+)
- Desktop: lg: (1024px+)
- Wide: xl: (1280px+)

**Mobile-First Adjustments:**
- Stack service cards vertically on mobile
- Bottom navigation bar on mobile (sticky)
- Drawer menu instead of horizontal nav
- Reduce hero height on mobile: min-h-[400px]
- Touch-friendly button sizes: min-h-[44px] on mobile

---

### H. Accessibility & Best Practices

- All interactive elements: focus:ring-2 focus:ring-primary focus:outline-none
- Color contrast: WCAG AA compliant (4.5:1 for text)
- Loading states: aria-busy and screen reader announcements
- Form validation: inline error messages with icons
- Keyboard navigation: full support with visible focus states
- Dark mode toggle: smooth transition-colors duration-200