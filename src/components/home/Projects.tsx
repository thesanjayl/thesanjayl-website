
"use client";

import Timeline, { type TimelineEvent } from "@/components/ui/timelineHorizontal";
import { X } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const PROJECTS: TimelineEvent[] = [
  {
    id: "website-development",
    date: "2023-01-01",
    title: "Website Development",
    description:
      "Creating modern, responsive, and high-performing websites for businesses and brands.",
    fullDescription:
      "Designing and developing websites that combine visual appeal, functionality, and performance. Working with modern frontend technologies, responsive layouts, and user-focused design to create meaningful digital experiences. From business websites and landing pages to portfolio websites and custom solutions.",
    media: (
      <img src="/asset/spacex.jpg" alt="Website Development" className="h-full w-full object-cover" />
    ),
  },
  {
    id: "wordpress-plugins",
    date: "2023-06-15",
    title: "WordPress Plugins",
    description:
      "Building custom WordPress plugins to extend functionality and simplify workflows.",
    fullDescription:
      "Exploring WordPress plugin development by creating custom features, functionality, and solutions that extend the capabilities of WordPress websites. Focusing on practical problem-solving, backend functionality, user-friendly interfaces, and seamless WordPress integration.",
    media: (
      <img src="/asset/spacex.jpg" alt="WordPress Plugin Development" className="h-full w-full object-cover" />
    ),
  },
  {
    id: "web-applications",
    date: "2024-01-15",
    title: "Web Applications",
    description:
      "Turning complex ideas into interactive, functional, and scalable web applications.",
    fullDescription:
      "Developing interactive web applications with modern technologies such as React, Next.js, TypeScript, and Node.js. Exploring application architecture, API integration, database management, authentication, and dynamic user interfaces to build solutions that go beyond traditional websites.",
    media: (
      <img src="/asset/spacex.jpg" alt="Web Application Development" className="h-full w-full object-cover" />
    ),
  },
  {
    id: "mobile-applications",
    date: "2024-06-15",
    title: "Mobile Applications",
    description:
      "Exploring mobile-first experiences and applications designed for everyday users.",
    fullDescription:
      "Exploring mobile application development with a focus on intuitive interfaces, smooth interactions, and practical functionality. Building an understanding of mobile-first design, application workflows, API connectivity, and creating digital experiences that work seamlessly across devices.",
    media: (
      <img src="/asset/spacex.jpg" alt="Mobile Application Development" className="h-full w-full object-cover" />
    ),
  },
];

export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] =
    useState<TimelineEvent | null>(null);

  return (
    <div className="w-full min-w-0 max-w-full overflow-x-clip py-6">

      {/* Section Heading */}
      <Reveal>
        <div className="pb-12 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--swiss-accent)]">
            Ideas into reality
          </p>

          <h2
            id="projects-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
          >
            Things I've Built.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            Exploring technology, solving problems, and building digital
            experiences through websites, applications, and custom solutions.
          </p>
        </div>
      </Reveal>

      {/* Projects Showcase */}
      <div className="w-full min-w-0 max-w-full overflow-x-clip">
        <Timeline
          events={PROJECTS}
          defaultValue="web-applications"
          aria-label="Projects showcase"
          onReadMore={setSelectedProject}
        />
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="relative w-full max-w-lg rounded-2xl border border-border bg-background p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close dialog"
              className="absolute right-4 top-4 rounded-full p-2 hover:bg-muted"
            >
              <X className="size-5" />
            </button>

            <h2
              id="project-dialog-title"
              className="mb-4 pr-8 text-xl font-bold"
            >
              {selectedProject.title}
            </h2>

            <p className="text-sm leading-7 text-muted-foreground">
              {selectedProject.fullDescription}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
