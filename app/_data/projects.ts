import type { Project } from "@/app/_types";

export const projects: Project[] = [
  {
    id: 1,
    title: "GLS Verkstad",
    description:
      "A full-stack web application for a vehicle repair workshop where customers can submit contact requests, service bookings and damage inspection bookings.",
    technologies: [
      "ASP.NET Core Web API",
      "C#",
      "SQLite",
      "JavaScript",
      "HTML",
      "CSS",
      "Azure App Service",
      "Netlify",
    ],
    githubUrl: "https://github.com/dorsa-moradi",
    liveUrl: "#",
    gradient: "from-cyan-500 to-blue-600",
    featured: true,
  },
  {
    id: 2,
    title: "MediaFlix",
    description:
      "A media management platform where users can manage books and movies, write reviews and track watched or read content.",
    technologies: [
      ".NET 8",
      "ASP.NET Core",
      "Entity Framework Core",
      "React",
      "JWT Authentication",
      "SQL Server",
    ],
    githubUrl: "https://github.com/dorsa-moradi",
    gradient: "from-violet-500 to-purple-700",
    featured: true,
  },
  {
    id: 3,
    title: "ParkMate",
    description:
      "A parking management system where users can register vehicles, start and stop parking sessions and view parking history.",
    technologies: ["C#", "Entity Framework Core", "SQL Server"],
    githubUrl: "https://github.com/dorsa-moradi",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: 4,
    title: "LibraryDB",
    description:
      "A library management application that allows users to borrow books, reserve titles and manage penalties.",
    technologies: ["C#", "Entity Framework Core", "SQL Server"],
    githubUrl: "https://github.com/dorsa-moradi",
    gradient: "from-orange-500 to-rose-600",
  },
  {
    id: 5,
    title: "Warehouse Management API",
    description:
      "REST API for inventory and supplier management built with Clean Architecture principles.",
    technologies: [
      ".NET 8",
      "ASP.NET Core Web API",
      "SQL Server",
      "FluentValidation",
      "AutoMapper",
    ],
    githubUrl: "https://github.com/dorsa-moradi",
    gradient: "from-indigo-500 to-violet-600",
    featured: true,
  },
];
