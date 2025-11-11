# Leave Management System (React + Vite + Tailwind + Redux Toolkit)

A single-directory, client-side Leave Management System with authentication state, role-based routing (employee/admin), leave application flow, approvals, and basic employee management.

## Tech
- React 18 + Vite
- React Router v6
- Redux Toolkit + React Redux
- Tailwind CSS

## Getting Started

1) Install dependencies
```bash
npm install
```

2) Run the dev server
```bash
npm run dev
```
Open the URL shown in the terminal (defaults to http://localhost:5173).

3) Build for production
```bash
npm run build
npm run preview
```

## Features
- Login with role selection (employee/admin) persisted in localStorage
- Sidebar navigation and protected routes
- Apply Leave with date range and day calculation
- My Leaves table with statuses and cancel action
- Admin Approvals to approve/reject pending leaves
- Employees list with add/remove (admin)

## Structure
```
leaveManagement/
  src/
    assets/          # images/banners
    components/      # reusable UI/layout
    pages/           # route pages (login, dashboard, apply, etc.)
    store/           # redux toolkit store and slices
```

## Notes
- This is a client-only demo; data is persisted only in memory and localStorage.
- Replace assets as you wish in `src/assets/`.


