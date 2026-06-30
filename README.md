# Neetu's Lab — Women's Healthcare Website

A premium, modern React + Vite + Tailwind CSS frontend for an OBGYN clinic, "Neetu's Lab".

## Tech Stack
- React 18 + Vite
- Tailwind CSS (custom brand tokens)
- React Router DOM
- Framer Motion (animations)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/   Reusable UI sections (Navbar, Hero, ServicesGrid, AppointmentForm, etc.)
  pages/        Route-level pages (Home, About, Services, Doctor, Appointment, Contact)
  layouts/      MainLayout (TopBar + Navbar + Outlet + Footer)
  routes/       AppRoutes.jsx — React Router route definitions
  data/         Sample content arrays (doctor.js, services.js, content.js, nav.js)
  hooks/        useScrollToTop, useScrollPosition
  utils/        validation.js — form validation helpers
```

## Brand Tokens
- Primary: `#E75480` (Rose Pink)
- Secondary: `#7C3AED` (Soft Purple)
- Accent: `#14B8A6` (Teal)
- Background: `#FFF7FA`
- Text: `#1F2937`
- Fonts: Poppins (display) + Inter (body)
