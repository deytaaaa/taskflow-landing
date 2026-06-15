# TaskFlow — SaaS Task Manager Landing Page
## Complete Implementation Specification

> **Stack:** Next.js 14 (App Router) · Tailwind CSS · Framer Motion · TypeScript  
> **Theme:** Dark mode · Purple/blue gradient accents · Glassmorphism · Smooth animations

---

## 📁 Folder Structure

```
taskflow-landing/
├── app/
│   ├── layout.tsx                  # Root layout (metadata, fonts, globals)
│   ├── page.tsx                    # Main landing page (assembles all sections)
│   └── globals.css                 # Global styles, custom scrollbar, AOS overrides
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Sticky top nav with blur backdrop
│   │   └── Footer.tsx              # Footer with links and copyright
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx         # Gradient bg, headline, CTA, app mockup
│   │   ├── FeaturesSection.tsx     # Feature icon cards grid
│   │   ├── HowItWorksSection.tsx   # 3-step process with connector line
│   │   ├── PricingSection.tsx      # 3 pricing cards (Free / Pro / Team)
│   │   ├── TestimonialsSection.tsx # Testimonial cards carousel/grid
│   │   ├── FAQSection.tsx          # Accordion FAQ
│   │   └── CTASection.tsx          # Final call-to-action banner
│   │
│   ├── ui/
│   │   ├── Button.tsx              # Reusable Button (primary, outline, ghost)
│   │   ├── Badge.tsx               # "Most Popular" badge, label chips
│   │   ├── GlassCard.tsx           # Reusable glassmorphism card wrapper
│   │   ├── AnimatedTaskCard.tsx    # Floating task card (used in hero)
│   │   └── SectionHeading.tsx      # Consistent section title + subtitle
│   │
│   └── icons/
│       └── FeatureIcons.tsx        # SVG icon components for features
│
├── public/
│   ├── images/
│   │   ├── app-mockup.png          # App dashboard screenshot/mockup
│   │   └── og-image.png            # Open Graph image (1200×630)
│   └── favicon.ico
│
├── lib/
│   ├── data/
│   │   ├── features.ts             # Feature card data array
│   │   ├── pricing.ts              # Pricing plan data array
│   │   ├── testimonials.ts         # Testimonial data array
│   │   └── faq.ts                  # FAQ question/answer pairs
│   └── utils.ts                    # cn() classname helper (clsx + tailwind-merge)
│
├── hooks/
│   └── useInView.ts                # Custom hook for scroll-triggered animations
│
├── tailwind.config.ts              # Extended theme (colors, fonts, animations)
├── next.config.ts                  # Next.js config
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🎨 Design System

### Color Palette

```ts
// tailwind.config.ts → theme.extend.colors
colors: {
  brand: {
    purple:     '#7C3AED',   // Primary CTA
    'purple-light': '#A78BFA',
    blue:       '#3B82F6',
    'blue-dark': '#1D4ED8',
    glow:       '#8B5CF6',   // Used in box-shadows / gradients
  },
  surface: {
    bg:         '#0A0A0F',   // Page background
    card:       '#13131A',   // Card base
    border:     '#1E1E2E',   // Subtle borders
    muted:      '#2A2A3D',   // Hover states
  },
  text: {
    primary:    '#F8F8FF',
    secondary:  '#9CA3AF',
    accent:     '#C4B5FD',   // Purple-tinted secondary
  }
}
```

### Typography

```ts
// app/layout.tsx — import from next/font/google
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'

// Plus Jakarta Sans → headings (h1–h4)
// Inter → body, labels, captions
```

Font size scale (Tailwind classes used across sections):

| Element         | Class                          |
|-----------------|-------------------------------|
| Hero H1         | `text-5xl md:text-7xl`        |
| Section title   | `text-3xl md:text-4xl`        |
| Card title      | `text-xl font-semibold`       |
| Body text       | `text-base text-text-secondary` |
| Caption/label   | `text-sm text-text-accent`    |

### Gradients

```css
/* Hero background */
background: linear-gradient(135deg, #0A0A0F 0%, #1A0B2E 50%, #0D1B3E 100%);

/* Gradient text (hero H1) */
background: linear-gradient(90deg, #A78BFA, #60A5FA);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;

/* Glow orbs (decorative blobs behind hero) */
.orb-purple { background: radial-gradient(circle, rgba(124,58,237,0.3), transparent 60%); }
.orb-blue   { background: radial-gradient(circle, rgba(59,130,246,0.2), transparent 60%); }
```

### Glassmorphism Card (`GlassCard.tsx`)

```tsx
// Reuse this for feature cards, testimonials, pricing
<div className="
  bg-white/5 
  border border-white/10 
  backdrop-blur-md 
  rounded-2xl 
  shadow-[0_8px_32px_rgba(0,0,0,0.4)]
  hover:border-brand-purple/40
  hover:bg-white/8
  transition-all duration-300
">
  {children}
</div>
```

---

## 🧭 Navbar — `components/layout/Navbar.tsx`

**Behavior:** Fixed top, `backdrop-blur-md` + `bg-surface-bg/80` on scroll (use `useScrolled` hook).

```tsx
// Structure
<nav className="fixed top-0 w-full z-50 transition-all">
  <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
    
    {/* Logo */}
    <Logo />   {/* Purple lightning bolt SVG + "TaskFlow" wordmark */}
    
    {/* Nav links — hidden on mobile */}
    <NavLinks links={['Features', 'How It Works', 'Pricing', 'FAQ']} />
    
    {/* CTA */}
    <div className="flex gap-3">
      <Button variant="ghost">Log in</Button>
      <Button variant="primary">Get Started Free</Button>
    </div>

    {/* Mobile hamburger menu */}
    <MobileMenuToggle />
  </div>
</nav>
```

**Scroll behavior:**
```ts
const [scrolled, setScrolled] = useState(false)
useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 20)
  window.addEventListener('scroll', onScroll)
  return () => window.removeEventListener('scroll', onScroll)
}, [])
```

---

## 🟣 Hero Section — `components/sections/HeroSection.tsx`

### Layout

```
[   GLOW ORB PURPLE                                    ]
[                                                      ]
[  🏷 "Trusted by 10,000+ users" pill badge            ]
[                                                      ]
[  Manage Tasks.                                       ]
[  Stay Focused.                                       ]
[  Get Things Done.                     [APP MOCKUP]  ]
[                                                      ]
[  A modern task manager designed to…   [FLOAT CARDS] ]
[                                                      ]
[  [Get Started Free]  [View Demo ▶]                  ]
[                                                      ]
[   GLOW ORB BLUE                                      ]
```

### Animations (Framer Motion)

```tsx
// Headline — staggered word reveal
const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } }
const word = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }

// Floating task cards — infinite y-axis loop
<motion.div
  animate={{ y: [0, -12, 0] }}
  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
>
  <AnimatedTaskCard />
</motion.div>
```

### Floating Task Cards (`AnimatedTaskCard.tsx`)

Three glassmorphism mini-cards floating around the mockup:

```tsx
// Card 1 — top right
{ title: "Design Review", priority: "High", due: "Today", tag: "🔴" }

// Card 2 — bottom left (delayed animation)
{ title: "Write Blog Post", priority: "Medium", due: "Tomorrow", tag: "🟡" }

// Card 3 — middle right (further delay)
{ title: "Deploy v2.0", priority: "Low", due: "Friday", tag: "🟢" }
```

### CTA Buttons

```tsx
<div className="flex flex-col sm:flex-row gap-4 mt-8">
  <Button variant="primary" size="lg" icon={<ArrowRightIcon />}>
    Get Started Free
  </Button>
  <Button variant="outline" size="lg" icon={<PlayIcon />}>
    View Demo
  </Button>
</div>
```

---

## ⚡ Features Section — `components/sections/FeaturesSection.tsx`

### Layout

6-card grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`

### Data (`lib/data/features.ts`)

```ts
export const features = [
  {
    id: 1,
    icon: 'LayoutGrid',        // Lucide icon name
    title: 'Smart Task Organization',
    description: 'Automatically categorize and group your tasks using intelligent filters and custom tags.',
    color: 'purple',           // Used for icon bg tint
  },
  {
    id: 2,
    icon: 'Columns',
    title: 'Drag & Drop Boards',
    description: 'Move tasks between columns effortlessly with a fluid kanban-style interface.',
    color: 'blue',
  },
  {
    id: 3,
    icon: 'Bell',
    title: 'Due Date Reminders',
    description: 'Never miss a deadline. Get notified via email or push notification before tasks are due.',
    color: 'green',
  },
  {
    id: 4,
    icon: 'Flag',
    title: 'Priority Labels',
    description: 'Assign High, Medium, or Low priority to tasks and sort your work accordingly.',
    color: 'yellow',
  },
  {
    id: 5,
    icon: 'Users',
    title: 'Team Collaboration',
    description: 'Invite teammates, assign tasks, and leave comments — all in one shared workspace.',
    color: 'pink',
  },
  {
    id: 6,
    icon: 'BarChart2',
    title: 'Progress Analytics',
    description: 'Track completed tasks, productivity streaks, and weekly summaries with visual charts.',
    color: 'cyan',
  },
]
```

### Card Structure

```tsx
<GlassCard className="p-6 group cursor-pointer">
  {/* Icon circle */}
  <div className={`w-12 h-12 rounded-xl bg-${color}/20 flex items-center justify-center mb-4
                   group-hover:scale-110 transition-transform duration-300`}>
    <Icon className={`text-${color}-400 w-6 h-6`} />
  </div>

  <h3 className="text-xl font-semibold text-text-primary mb-2">{title}</h3>
  <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
</GlassCard>
```

**Scroll animation:** Each card fades in with `motion.div` staggered by index × 0.1s.

---

## 📊 How It Works Section — `components/sections/HowItWorksSection.tsx`

### Layout

Horizontal 3-step layout on desktop, vertical on mobile. Connected by a dashed gradient line.

```
  [Step 1]  ------>  [Step 2]  ------>  [Step 3]
```

### Steps Data

```ts
export const steps = [
  {
    number: '01',
    icon: 'PlusCircle',
    title: 'Create Tasks',
    description: 'Add tasks in seconds. Set a title, description, priority, and due date — or just jot it down quickly.',
    color: 'purple',
  },
  {
    number: '02',
    icon: 'LayoutDashboard',
    title: 'Organize by Board',
    description: 'Drag tasks into your kanban columns: To Do, In Progress, and Done. Organize by project or category.',
    color: 'blue',
  },
  {
    number: '03',
    icon: 'TrendingUp',
    title: 'Track Progress',
    description: 'Watch your productivity grow. View analytics, completed tasks, and celebrate your weekly wins.',
    color: 'green',
  },
]
```

### Step Card Structure

```tsx
<div className="relative flex flex-col items-center text-center">
  {/* Number badge */}
  <div className="text-xs font-bold text-brand-purple bg-brand-purple/10 
                  border border-brand-purple/30 rounded-full px-3 py-1 mb-4">
    STEP {number}
  </div>

  {/* Icon circle — larger than feature cards */}
  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-purple/30 to-brand-blue/20
                  flex items-center justify-center mb-6 shadow-lg shadow-brand-purple/20">
    <Icon className="w-10 h-10 text-white" />
  </div>

  <h3 className="text-2xl font-bold text-text-primary mb-3">{title}</h3>
  <p className="text-text-secondary max-w-xs leading-relaxed">{description}</p>
</div>
```

**Connector line (desktop only):**
```tsx
<div className="hidden lg:block absolute top-10 left-1/2 w-full h-px 
                bg-gradient-to-r from-brand-purple/40 via-brand-blue/40 to-transparent
                border-dashed" />
```

---

## 💳 Pricing Section — `components/sections/PricingSection.tsx`

### Layout

3-column grid on desktop, stacked on mobile. Center card ("Pro") is visually elevated with a glowing border and "Most Popular" badge.

### Data (`lib/data/pricing.ts`)

```ts
export const plans = [
  {
    name: 'Free',
    price: 0,
    currency: '₱',
    period: 'forever',
    tagline: 'Perfect for personal use',
    badge: null,
    features: [
      'Up to 20 tasks',
      '1 project board',
      'Basic due date reminders',
      'Priority labels',
      'Mobile app access',
      '— No team features',
    ],
    cta: 'Get Started Free',
    ctaVariant: 'outline',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 199,
    currency: '₱',
    period: 'month',
    tagline: 'Best for freelancers & students',
    badge: 'Most Popular',
    features: [
      'Unlimited tasks',
      'Unlimited boards',
      'Smart reminders & recurring tasks',
      'Priority labels + custom tags',
      'Progress analytics dashboard',
      'Mobile + desktop app',
    ],
    cta: 'Start Pro — ₱199/mo',
    ctaVariant: 'primary',
    highlighted: true,
  },
  {
    name: 'Team',
    price: 499,
    currency: '₱',
    period: 'month',
    tagline: 'For teams that move fast',
    badge: null,
    features: [
      'Everything in Pro',
      'Up to 10 team members',
      'Task assignment & comments',
      'Shared team boards',
      'Admin roles & permissions',
      'Priority email support',
    ],
    cta: 'Start Team Plan',
    ctaVariant: 'outline',
    highlighted: false,
  },
]
```

### Card Structure

```tsx
<GlassCard className={`p-8 relative flex flex-col ${plan.highlighted 
  ? 'border-brand-purple/60 shadow-[0_0_40px_rgba(124,58,237,0.25)] scale-105' 
  : ''}`}>
  
  {plan.badge && (
    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 
                      bg-brand-purple text-white text-xs px-4 py-1 rounded-full">
      {plan.badge}
    </Badge>
  )}

  <div className="mb-6">
    <p className="text-text-secondary text-sm mb-1">{plan.name}</p>
    <div className="flex items-end gap-1">
      <span className="text-5xl font-bold text-text-primary">{plan.currency}{plan.price}</span>
      <span className="text-text-secondary mb-2">/{plan.period}</span>
    </div>
    <p className="text-text-accent text-sm mt-2">{plan.tagline}</p>
  </div>

  <ul className="space-y-3 mb-8 flex-1">
    {plan.features.map(f => (
      <li key={f} className={`flex items-center gap-3 text-sm ${f.startsWith('—') 
        ? 'text-text-secondary/40 line-through' : 'text-text-secondary'}`}>
        {!f.startsWith('—') && <CheckIcon className="w-4 h-4 text-brand-purple flex-shrink-0" />}
        {f.replace('— ', '')}
      </li>
    ))}
  </ul>

  <Button variant={plan.ctaVariant} className="w-full">{plan.cta}</Button>
</GlassCard>
```

---

## 💬 Testimonials Section — `components/sections/TestimonialsSection.tsx`

### Layout

3-column grid on desktop, 1 column on mobile. Cards use glassmorphism. Include subtle quote icon decorations.

### Data (`lib/data/testimonials.ts`)

```ts
export const testimonials = [
  {
    id: 1,
    quote: "TaskFlow completely changed how I manage my school projects. I finish assignments earlier now and feel way less stressed.",
    name: "Aria Santos",
    role: "Computer Science Student",
    avatar: "AS",         // Initials fallback (no real photo)
    rating: 5,
  },
  {
    id: 2,
    quote: "The cleanest task manager UI I've ever used. Drag-and-drop boards work perfectly and the dark mode is beautiful.",
    name: "Marco Reyes",
    role: "Freelance Developer",
    avatar: "MR",
    rating: 5,
  },
  {
    id: 3,
    quote: "I've tried Notion, Todoist, and Trello. TaskFlow is simpler and faster for everyday task tracking. Highly recommend.",
    name: "Jenna Cruz",
    role: "UI/UX Designer",
    avatar: "JC",
    rating: 5,
  },
  {
    id: 4,
    quote: "Our whole team switched to TaskFlow last month. Assignment and collaboration features are surprisingly solid for a free tool.",
    name: "Liam Tan",
    role: "Project Manager",
    avatar: "LT",
    rating: 4,
  },
  {
    id: 5,
    quote: "Priority labels and due date reminders keep me on track. I never forget a deadline anymore. Simple but powerful.",
    name: "Sofia Lim",
    role: "Content Creator",
    avatar: "SL",
    rating: 5,
  },
  {
    id: 6,
    quote: "The analytics dashboard finally made me realize how much time I was wasting. Now I focus on what actually matters.",
    name: "Diego Morales",
    role: "Startup Founder",
    avatar: "DM",
    rating: 5,
  },
]
```

### Card Structure

```tsx
<GlassCard className="p-6 flex flex-col gap-4">
  {/* Stars */}
  <div className="flex gap-1">
    {Array.from({ length: t.rating }).map((_, i) => (
      <StarIcon key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
    ))}
  </div>

  {/* Quote */}
  <p className="text-text-secondary text-sm leading-relaxed flex-1">
    "{t.quote}"
  </p>

  {/* Author */}
  <div className="flex items-center gap-3 pt-2 border-t border-white/5">
    <div className="w-10 h-10 rounded-full bg-brand-purple/30 flex items-center 
                    justify-center text-brand-purple font-bold text-sm">
      {t.avatar}
    </div>
    <div>
      <p className="text-text-primary text-sm font-medium">{t.name}</p>
      <p className="text-text-secondary text-xs">{t.role}</p>
    </div>
  </div>
</GlassCard>
```

---

## ❓ FAQ Section — `components/sections/FAQSection.tsx`

### Behavior

Accordion: clicking a question expands the answer with a smooth height animation (Framer Motion `AnimatePresence`).

### Data (`lib/data/faq.ts`)

```ts
export const faqs = [
  {
    q: "Is TaskFlow free to use?",
    a: "Yes! TaskFlow has a generous free plan that includes up to 20 tasks and 1 project board — no credit card required. You can upgrade to Pro or Team whenever you're ready.",
  },
  {
    q: "Can I use TaskFlow on mobile?",
    a: "Absolutely. TaskFlow is fully responsive and works great on any device. Native iOS and Android apps are coming soon.",
  },
  {
    q: "Do I need to sign up to try it?",
    a: "You can explore the demo without signing up. Creating an account is free and takes less than 30 seconds.",
  },
  {
    q: "Is there team collaboration support?",
    a: "Team collaboration is available on the Team Plan (₱499/month). It includes task assignment, shared boards, comments, and admin roles.",
  },
  {
    q: "Can I export my tasks?",
    a: "Yes. Pro and Team users can export tasks as CSV or JSON at any time from their settings dashboard.",
  },
  {
    q: "How secure is my data?",
    a: "All data is encrypted at rest and in transit using AES-256 and TLS 1.3. We never sell or share your data with third parties.",
  },
]
```

### Accordion Item Structure

```tsx
const [openId, setOpenId] = useState<number | null>(null)

<div className="border border-surface-border rounded-xl overflow-hidden">
  {/* Question row */}
  <button
    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
    className="w-full flex items-center justify-between px-6 py-4 
               text-left text-text-primary font-medium hover:bg-white/3 transition-colors"
  >
    {faq.q}
    <ChevronDownIcon className={`w-5 h-5 text-brand-purple transition-transform duration-300
                                 ${openId === faq.id ? 'rotate-180' : ''}`} />
  </button>

  {/* Answer — animated height */}
  <AnimatePresence>
    {openId === faq.id && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-5 text-text-secondary text-sm leading-relaxed">
          {faq.a}
        </p>
      </motion.div>
    )}
  </AnimatePresence>
</div>
```

---

## 📩 Final CTA Section — `components/sections/CTASection.tsx`

### Layout

Full-width banner with a radial purple glow center, centered text, and a single CTA button.

```tsx
<section className="relative py-32 overflow-hidden">
  {/* Glow backdrop */}
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div className="w-[600px] h-[300px] bg-brand-purple/20 rounded-full blur-[100px]" />
  </div>

  <div className="relative max-w-2xl mx-auto text-center px-6">
    <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
      Start organizing your tasks today
    </h2>
    <p className="text-text-secondary text-lg mb-8">
      Join thousands of productive people. Free forever — no credit card needed.
    </p>
    <Button variant="primary" size="xl">
      Get Started Free →
    </Button>
    <p className="text-text-secondary text-xs mt-4">
      Free plan · No credit card · Cancel anytime
    </p>
  </div>
</section>
```

---

## 🦶 Footer — `components/layout/Footer.tsx`

```tsx
<footer className="border-t border-surface-border py-12 px-6">
  <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
    
    {/* Brand column */}
    <div className="col-span-2 md:col-span-1">
      <Logo />
      <p className="text-text-secondary text-sm mt-3 max-w-xs">
        The modern task manager for productive people.
      </p>
    </div>

    {/* Links */}
    <FooterColumn title="Product"  links={['Features', 'Pricing', 'Changelog', 'Roadmap']} />
    <FooterColumn title="Company"  links={['About', 'Blog', 'Careers', 'Press']} />
    <FooterColumn title="Support"  links={['Help Center', 'Contact', 'Privacy Policy', 'Terms']} />
  </div>

  <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-surface-border 
                  flex flex-col sm:flex-row justify-between items-center gap-4">
    <p className="text-text-secondary text-xs">© 2025 TaskFlow. All rights reserved.</p>
    <SocialIcons />    {/* Twitter, GitHub, LinkedIn */}
  </div>
</footer>
```

---

## 🔘 Reusable UI Components

### `Button.tsx`

```tsx
type ButtonProps = {
  variant: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>

const variants = {
  primary: 'bg-brand-purple hover:bg-brand-purple/90 text-white shadow-lg shadow-brand-purple/30',
  outline: 'border border-brand-purple/50 text-brand-purple hover:bg-brand-purple/10',
  ghost:   'text-text-secondary hover:text-text-primary hover:bg-white/5',
}

const sizes = {
  sm:  'px-3 py-1.5 text-sm',
  md:  'px-5 py-2.5 text-sm',
  lg:  'px-6 py-3 text-base',
  xl:  'px-8 py-4 text-lg',
}
```

### `SectionHeading.tsx`

```tsx
type SectionHeadingProps = {
  eyebrow?: string    // e.g. "FEATURES" label above title
  title: string
  subtitle?: string
  centered?: boolean
}

// Usage
<SectionHeading
  eyebrow="HOW IT WORKS"
  title="Three simple steps"
  subtitle="TaskFlow is built for speed. Get organized in minutes."
  centered
/>
```

---

## 📦 Dependencies

### Install Command

```bash
npx create-next-app@latest taskflow-landing --typescript --tailwind --app
cd taskflow-landing
npm install framer-motion lucide-react clsx tailwind-merge
```

### `package.json` dependencies

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.400.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

---

## ⚙️ `tailwind.config.ts`

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7C3AED',
          'purple-light': '#A78BFA',
          blue: '#3B82F6',
          glow: '#8B5CF6',
        },
        surface: {
          bg: '#0A0A0F',
          card: '#13131A',
          border: '#1E1E2E',
          muted: '#2A2A3D',
        },
        text: {
          primary: '#F8F8FF',
          secondary: '#9CA3AF',
          accent: '#C4B5FD',
        },
      },
      fontFamily: {
        sans:     ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading:  ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0A0A0F 0%, #1A0B2E 50%, #0D1B3E 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
        'cta-gradient':  'linear-gradient(90deg, #7C3AED, #3B82F6)',
      },
      animation: {
        'float':      'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124,58,237,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(124,58,237,0.6)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

---

## 🌍 `app/layout.tsx`

```tsx
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  title: 'TaskFlow — Manage Tasks. Stay Focused. Get Things Done.',
  description: 'A modern task manager designed to boost productivity and simplify your workflow.',
  openGraph: {
    title: 'TaskFlow',
    description: 'Modern task management for productive people.',
    images: ['/images/og-image.png'],
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jakarta.variable} font-sans bg-surface-bg text-text-primary antialiased`}>
        {children}
      </body>
    </html>
  )
}
```

---

## 🏠 `app/page.tsx`

```tsx
import Navbar             from '@/components/layout/Navbar'
import Footer             from '@/components/layout/Footer'
import HeroSection        from '@/components/sections/HeroSection'
import FeaturesSection    from '@/components/sections/FeaturesSection'
import HowItWorksSection  from '@/components/sections/HowItWorksSection'
import PricingSection     from '@/components/sections/PricingSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FAQSection         from '@/components/sections/FAQSection'
import CTASection         from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
```

---

## 🎬 Animation Strategy

All scroll-triggered animations use Framer Motion's `whileInView` with `viewport={{ once: true }}`.

```tsx
// Standard pattern for any animated section card
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
>
  {/* card content */}
</motion.div>
```

| Section         | Animation                          |
|-----------------|------------------------------------|
| Hero headline   | Staggered word reveal (y + opacity)|
| Hero CTA        | Fade up, 0.6s delay                |
| App mockup      | Scale from 0.9 + opacity           |
| Float cards     | `animate={{ y: [0, -12, 0] }}` loop|
| Feature cards   | Stagger fade-up (0.1s per card)    |
| How It Works    | Left-to-right slide per step       |
| Pricing cards   | Fade-up, center card has scale     |
| Testimonials    | Fade-up stagger                    |
| FAQ             | AnimatePresence for answer height  |
| Final CTA       | Fade-up with glow pulse            |

---

## ✅ Implementation Checklist

```
[ ] Initialize Next.js 14 project with TypeScript + Tailwind
[ ] Install framer-motion, lucide-react, clsx, tailwind-merge
[ ] Configure tailwind.config.ts with brand colors and animations
[ ] Set up app/layout.tsx with fonts and metadata
[ ] Create lib/utils.ts with cn() helper
[ ] Build reusable UI: Button, Badge, GlassCard, SectionHeading
[ ] Create all data files in lib/data/
[ ] Build Navbar with scroll behavior and mobile menu
[ ] Build HeroSection with floating cards and animations
[ ] Build FeaturesSection with 6 icon cards
[ ] Build HowItWorksSection with 3 steps
[ ] Build PricingSection with 3 plan cards
[ ] Build TestimonialsSection with 6 testimonials
[ ] Build FAQSection with accordion behavior
[ ] Build CTASection with glow backdrop
[ ] Build Footer with 4-column layout
[ ] Wire up app/page.tsx
[ ] Test responsive layout (mobile/tablet/desktop)
[ ] Optimize images with next/image
[ ] Final performance check (Lighthouse > 90)
```

---

*Generated spec for TaskFlow Landing Page · Next.js 14 + Tailwind CSS + Framer Motion*
