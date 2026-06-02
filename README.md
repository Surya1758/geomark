<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Firebase-12-FFCA28?style=for-the-badge&logo=firebase" alt="Firebase" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss" alt="Tailwind" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
</p>

# 🌍 GeoMark

**GeoMark** is a modern, full-stack **Employee Management & Geolocation-based Attendance System** built with Next.js 15 and Firebase. It features GPS-verified check-ins, real-time dashboards, role-based access, and a premium SaaS-grade UI.

---

## ✨ Features

### 🏢 Admin Dashboard
- **Real-time attendance monitoring** — live check-in/check-out feed with worked hours and shift analysis
- **Employee management** — add, edit, and remove employees with department organization
- **Attendance logs** — searchable, filterable history with date range support
- **Reports & analytics** — attendance trends, department breakdowns, and exportable reports
- **Organization settings** — configure shift hours, office location, geofence radius

### 👤 Employee Portal
- **GPS-verified attendance** — check-in/check-out with geolocation validation against office coordinates
- **Attendance calendar** — visual monthly view of attendance records
- **Attendance history** — detailed log of all past check-ins with worked hours
- **Profile management** — view and update personal information

### 🎨 Premium SaaS Design
- **Glassmorphism effects** — frosted glass cards, blurred backgrounds, subtle shadows
- **Purple/lavender gradient palette** — `#6D5DFC` primary, `#B794F4` secondary, `#F8B4D9` accent
- **Framer Motion animations** — scroll-driven reveals, staggered entrances, micro-interactions
- **Recharts dashboards** — live data visualization with area, bar, pie, and line charts
- **Outfit typography** — modern Google Font for clean readability
- **Fully responsive** — optimized for mobile (375px), tablet (768px), and desktop (1440px+)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 15](https://nextjs.org/) with Turbopack |
| **Language** | TypeScript 5 |
| **UI** | React 19, [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Charts** | [Recharts](https://recharts.org/) |
| **Backend** | [Firebase](https://firebase.google.com/) (Auth, Firestore, Cloud Functions) |
| **Forms** | React Hook Form + Zod validation |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Notifications** | [Sonner](https://sonner.emilkowal.dev/) toast library |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm**, **yarn**, **pnpm**, or **bun**
- **Firebase project** with Firestore and Authentication enabled

### Installation

```bash
# Clone the repository
git clone https://github.com/Surya1758/geomark.git
cd geomark

# Install dependencies
npm install
```

### Environment Setup

Create a `.env.local` file in the root directory with your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page (10-section SaaS layout)
│   ├── login/page.tsx        # Login page
│   ├── signup/page.tsx       # Signup page with role selection
│   ├── admin/page.tsx        # Admin dashboard (protected)
│   ├── employee/page.tsx     # Employee dashboard (protected)
│   ├── globals.css           # Design tokens & animations
│   └── layout.tsx            # Root layout with Outfit font
├── components/
│   ├── landing/              # 10 landing page sections
│   │   ├── Header.tsx        # Glassmorphic navbar
│   │   ├── Hero.tsx          # Hero with gradient text & glow orbs
│   │   ├── FloatingDashboard.tsx  # Animated Recharts preview cards
│   │   ├── Benefits.tsx      # 3 benefit cards
│   │   ├── Features.tsx      # 2×3 feature grid
│   │   ├── Integrations.tsx  # Orbital integration hub
│   │   ├── Analytics.tsx     # Dashboard widget showcase
│   │   ├── Testimonials.tsx  # Review cards
│   │   ├── CTASection.tsx    # Gradient CTA banner
│   │   └── Footer.tsx        # 4-column footer
│   ├── auth/                 # Authentication forms
│   │   ├── LoginForm.tsx     # Premium login with animations
│   │   └── SignUpForm.tsx    # Role-based signup
│   ├── dashboard/            # Dashboard components
│   │   ├── AdminDashboard.tsx    # Admin shell
│   │   ├── EmployeeDashboard.tsx # Employee shell
│   │   ├── admin/            # Admin views (Dashboard, Employees, Attendance, Reports, Org)
│   │   └── employee/         # Employee views (Dashboard, History, Profile)
│   └── ui/                   # shadcn/ui primitives
├── context/
│   └── AuthContext.tsx        # Auth provider with role-based routing
└── lib/
    └── firebase/              # Firebase services (auth, attendance, admin)
```

---

## 🎨 Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| **Primary** | `#6D5DFC` | Buttons, active states, links |
| **Secondary** | `#B794F4` | Gradients, secondary accents |
| **Accent** | `#F8B4D9` | Highlights, pink accents |
| **Background** | `#FAFAFC` | Page backgrounds |
| **Text Primary** | `#111827` | Headings, body text |
| **Text Secondary** | `#6B7280` | Subtitles, muted text |

### Typography

- **Display/Headings**: Outfit (Google Font)
- **Body/UI**: Inter (system fallback)

### Design Principles

- **Glassmorphism** — frosted glass effects with `backdrop-blur` and translucent backgrounds
- **Generous whitespace** — spacious layouts with `rounded-2xl` (16px) border radii
- **Soft shadows** — `shadow-[#6D5DFC]/20` purple-tinted elevation
- **Micro-animations** — hover lifts, staggered reveals, gradient shifts

---

## 🔐 Authentication & Roles

| Role | Access | Capabilities |
|---|---|---|
| **Admin** | `/admin` | Manage employees, view all attendance, generate reports, configure organization |
| **Employee** | `/employee` | Mark attendance (GPS-verified), view personal history, manage profile |

- Role-based routing via `ProtectedRoute` component
- Firebase Authentication with email/password
- Organization-scoped data isolation

---

## 📄 License

This project is private. All rights reserved.

---

<p align="center">
  Built with ❤️ using Next.js, Firebase & Framer Motion
</p>
