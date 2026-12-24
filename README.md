<div align="center">

# UWU Project Management System

**A role-based web app for managing university student projects, from supervisor assignment to final report.**

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Chakra UI](https://img.shields.io/badge/Chakra_UI-319795?logo=chakraui&logoColor=white)
![PHP](https://img.shields.io/badge/PHP_REST_API-777BB4?logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)

[Features](#features) · [Screenshots](#screenshots) · [Architecture](#architecture) · [Getting started](#getting-started) · [My contribution](#my-contribution)

</div>

![Manager dashboard with project statistics and a kanban board](docs/screenshots/manager-dashboard.png)

## About

Student project groups at Uva Wellassa University involve three kinds of people: students doing the work, a student project manager leading the group, and a coordinator overseeing every group. This system gives each of them their own workspace on top of the same data, so tasks, meetings, notices, supervisors and reports stay in one place.

This repository contains the **React frontend**. It talks to a separate PHP and MySQL REST API.

## Features

| Project manager | Member | Coordinator |
|---|---|---|
| Create, edit and delete projects | See assigned projects and tasks | See every project and its progress |
| Add and remove project members | Move own tasks across the kanban board | Add, edit and remove supervisors |
| Create tasks and assign people | Track completion per project | Assign supervisors to projects |
| Schedule meetings in the calendar | View meetings and notices | Publish notices by priority |
| Generate PDF project reports | Download project reports | View the shared calendar |

**Across the app**

- Separate protected routes and layouts for each role
- Drag-and-drop kanban board (To Do, In Progress, Done)
- Month, week, day and agenda calendar views
- Profile editing with image upload
- Registration restricted to university email addresses

## Screenshots

All names and projects shown are demo data.

| Project details and kanban board | Calendar |
|---|---|
| ![Project page with members, supervisor and tasks](docs/screenshots/manager-project.png) | ![Calendar with scheduled meetings](docs/screenshots/manager-calendar.png) |
| **Member dashboard** | **Supervisor assignment** |
| ![Member dashboard with completion progress](docs/screenshots/member-dashboard.png) | ![Coordinator assigning supervisors to projects](docs/screenshots/coordinator-projects.png) |

## Architecture

```mermaid
flowchart LR
    M[Manager] --> UI
    S[Member] --> UI
    C[Coordinator] --> UI
    UI["React + TypeScript<br/>role-based routes"] -->|"JSON over HTTP<br/>session cookies"| API["PHP REST API<br/>role checks per endpoint"]
    API --> DB[(MySQL)]
    API --> PDF["PDF reports<br/>Dompdf"]
```

- **Access is checked on both sides.** The frontend guards routes by role, and the API checks the role again on each protected request.
- **Tokens stay out of request code.** Requests are authenticated with HttpOnly cookies that the browser sends automatically.
- **The API address is configuration.** `VITE_BASE_URL` selects the backend, so local and production builds use the same code.

### Tech stack

| Area | Tools |
|---|---|
| UI | React 19, TypeScript, Tailwind CSS, Chakra UI, Lucide icons |
| Routing and forms | React Router 7, React Hook Form |
| Interaction | FullCalendar, @hello-pangea/dnd, Framer Motion |
| Backend (separate) | PHP 8, MySQL, JWT and PHP sessions, Dompdf |
| Build and deployment | Vite 6, Netlify |

### Project structure

```text
src/
├── app-routes.tsx         All routes, grouped by role
├── ProtectedRoute.tsx     Role guard
├── components/
│   ├── layouts/           Manager, member and coordinator shells
│   ├── pages/             Pages, grouped by role
│   └── ui/                Sidebars, header, kanban board, shared components
└── lib/                   API helpers
```

## Getting started

**You need:** Node.js 20 or newer, and the PHP backend running with its MySQL database.

```bash
git clone https://github.com/PrabhaniJeewanthika/UWU_Project_Management_System.git
cd UWU_Project_Management_System
npm install
npm run dev
```

Open http://localhost:5173.

In development the app expects the API at `http://localhost:8000`. To use a different address, create `.env.development.local`:

```env
VITE_BASE_URL=http://localhost:8080
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |

For production, set `VITE_BASE_URL` in the build environment.

## My contribution

I'm **[Prabhani Jeewanthika](https://github.com/PrabhaniJeewanthika)**. I started this repository and worked mainly on the frontend:

- Set up the initial project, page routing and role-based structure
- Built the first manager, member and coordinator layouts, with the sidebar and header
- Built the first versions of the manager dashboard, project list, project details, task and profile pages
- Created the first kanban board and calendar components
- Configured the original GitHub Actions deployment to Azure Static Web Apps (since replaced by Netlify)

The [commit history](https://github.com/PrabhaniJeewanthika/UWU_Project_Management_System/commits/main) shows the work in detail.

### Team

This was a group project, built together with:

- **[Gehan Liyanage](https://github.com/GehanLiyanage2002)**: API integration, authentication, and manager, member and coordinator pages
- **[Ayesha Senevirathne](https://github.com/AyeshaSenevirathne)**: supervisor, notice and profile pages
- **[akakanishka](https://github.com/akakanishka)**: early coordinator login and dashboard pages

## Roadmap

- [ ] Password reset by email
- [ ] Live data on the coordinator report and profile pages
- [ ] Automated tests
- [ ] Responsive layout for mobile screens
