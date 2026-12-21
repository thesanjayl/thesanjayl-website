
"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { X, ArrowUpRight, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MILESTONES = [
  {
    id: "01",
    date: "2003",
    title: "The Beginning",
    role: "Chapter One",
    description:
      "Every great story starts somewhere. Mine started in 2003.",
    fullDescription:
      "Born in 2003. A completely ordinary beginning that would eventually turn into an interesting journey of learning, experimenting, failing, and discovering what I really wanted to do with life.",
    keyword: "BEGIN",
  },
  {
    id: "02",
    date: "2020 — 2022",
    title: "The Learning Phase",
    role: "Discovering New Possibilities",
    description:
      "Exploring technology, digital platforms, and the possibilities of the internet.",
    fullDescription:
      "Started becoming curious about how websites, digital platforms, businesses, and online ecosystems actually work. The internet was no longer just entertainment; it was becoming a place to learn and build.",
    keyword: "EXPLORE",
  },
  {
    id: "03",
    date: "2023 — 2024",
    title: "Finding My Direction",
    role: "From Learning to Building",
    description:
      "Discovering digital marketing, online business, and creative possibilities.",
    fullDescription:
      "Began exploring digital marketing, content, online businesses, and the opportunities created by the digital economy. Experimentation became more interesting than simply consuming information.",
    keyword: "CREATE",
  },
  {
    id: "04",
    date: "2025 — 2026",
    title: "The Builder Era",
    role: "Technology & Entrepreneurship",
    description:
      "Combining marketing, technology, creativity, and entrepreneurship.",
    fullDescription:
      "A major transition. Started getting hands-on with software development, understanding programming concepts, building interfaces, and exploring the engineering side of the internet. Also began experimenting with entrepreneurship and turning ideas into actual projects.",
    keyword: "BUILD",
  },
  {
    id: "05",
    date: "2027 — FUTURE",
    title: "What's Next?",
    role: "The Story Continues",
    description:
      "Bigger ideas, better products, and ambitious goals.",
    fullDescription:
      "The goal is to keep learning, build meaningful products, grow businesses, and create something that makes a real difference. The story is still being written.",
    keyword: "FUTURE",
  },
];

type Milestone = (typeof MILESTONES)[number];

export default function VerticalTimeline() {
  const containerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [selectedMilestone, setSelectedMilestone] =
    useState<Milestone | null>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // Main timeline progress
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1,
          },
        }
      );

      // Individual milestone animations
      const milestones =
        gsap.utils.toArray<HTMLElement>(".story-milestone");

      milestones.forEach((milestone, index) => {
        const image = milestone.querySelector(".story-image");
        const content = milestone.querySelectorAll(".story-content > *");
        const dot = milestone.querySelector(".story-dot");
        const keyword = milestone.querySelector(".story-keyword");

        const isEven = index % 2 === 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: milestone,
            start: "top 95%",
            end: "bottom 10%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        });

        // Milestone indicator
        if (dot) {
          tl.fromTo(
            dot,
            {
              scale: 0.5,
              backgroundColor: "var(--border)",
            },
            {
              scale: 1.3,
              backgroundColor: "var(--swiss-accent)",
              duration: 0.5,
              ease: "back.out(2)",
            },
            0
          );
        }

        // Image reveal
        if (image) {
          tl.fromTo(
            image,
            {
              opacity: 0,
              y: 50,
              scale: 0.92,
              filter: "blur(8px)",
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1,
              ease: "power3.out",
            },
            0
          );
        }

        // Text reveal
        if (content.length) {
          tl.fromTo(
            content,
            {
              opacity: 0,
              y: 12,
            },
            {
              opacity: 1,
              y: 0,
              stagger: 0.06,
              duration: 0.45,
              ease: "power2.out",
            },
            0
          );
        }

        // Background keyword parallax
        if (keyword) {
          gsap.to(keyword, {
            y: -70,
            ease: "none",
            scrollTrigger: {
              trigger: milestone,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // Image parallax
        if (image) {
          gsap.to(image, {
            y: isEven ? -25 : 25,
            ease: "none",
            scrollTrigger: {
              trigger: milestone,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      });
      ScrollTrigger.refresh();

      // // Smooth central spine parallax
      // gsap.to(".timeline-spine", {
      //   y: -30,
      //   ease: "none",
      //   scrollTrigger: {
      //     trigger: containerRef.current,
      //     start: "top bottom",
      //     end: "bottom top",
      //     scrub: 1.5,
      //   },
      // });

      // // Subtle milestone dot movement
      // gsap.utils.toArray<HTMLElement>(".story-dot").forEach((dot, index) => {
      //   gsap.to(dot, {
      //     y: index % 2 === 0 ? -8 : 8,
      //     ease: "none",
      //     scrollTrigger: {
      //       trigger: dot,
      //       start: "top bottom",
      //       end: "bottom top",
      //       scrub: 1.5,
      //     },
      //   });
      // });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="journey"
      className="relative w-full overflow-hidden bg-background py-24 text-foreground sm:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div className="absolute left-1/2 top-0 h-full w-px bg-foreground" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <Reveal>
          <div className="mb-24 text-center sm:mb-32">

            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--swiss-accent)]">
              The Chapters So Far
            </p>

            <h2
              id="journey-heading"
              className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl"
            >
              The Journey<span className="text-[var(--swiss-accent)]">.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
              Every experience leaves a mark. Every chapter
              brings something new.
            </p>

          </div>
        </Reveal>

        {/* Timeline */}
        <div className="relative">

          {/* Background timeline line */}
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-border md:left-1/2 md:-translate-x-1/2" />

          {/* Animated progress line */}
          <div
            ref={progressRef}
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-[var(--swiss-accent)] md:left-1/2 md:-translate-x-1/2"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-16 md:gap-30">

            {MILESTONES.map((milestone, index) => {
              const isEven = index % 2 === 0;

              return (
                <article
                  key={milestone.id}
                  className={cn(
                    "story-milestone group relative grid grid-cols-1 items-center gap-10 pl-10 md:grid-cols-2 md:gap-20 md:pl-0",
                    !isEven && "md:[direction:rtl]"
                  )}
                >

                  {/* Background keyword */}
                  <div
                    className={cn(
                      "story-keyword pointer-events-none absolute top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[20vw] font-bold tracking-[-0.09em] text-foreground/[0.035] md:text-[12vw]",
                      isEven
                        ? "left-0 md:left-1/4"
                        : "right-0 md:right-1/4"
                    )}
                  >
                    {milestone.keyword}
                  </div>

                  {/* Timeline dot */}
                  <div className="story-dot absolute left-0 top-10 z-20 size-4 rounded-full border-[4px] border-background bg-border md:left-1/2 md:-translate-x-1/2" />

                  {/* Image */}
                  <div
                    className={cn(
                      "relative z-10 flex",
                      isEven
                        ? "justify-start md:justify-end"
                        : "justify-start md:justify-end"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedMilestone(milestone)}
                      aria-label={`Read more about ${milestone.title}`}
                      className="story-image group/image relative aspect-[4/5] w-full max-w-[240px] cursor-pointer overflow-hidden rounded-lg border border-border bg-muted text-left"
                    >

                      <img
                        src="/asset/spacex.jpg"
                        alt={milestone.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-105"
                      />

                      {/* Image overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70" />

                      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                        <span className="font-mono text-xs tracking-widest">
                          CHAPTER {milestone.id}
                        </span>

                        <span className="flex size-9 items-center justify-center rounded-full border border-white/50 backdrop-blur-md transition-transform duration-300 group-hover/image:rotate-45">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>

                    </button>
                  </div>

                  {/* Content */}
                  <div
                    className={cn(
                      "story-content relative z-10 flex flex-col",
                      isEven
                        ? "md:items-start md:text-left"
                        : "md:items-end md:text-right",
                      "text-left"
                    )}
                    style={{ direction: "ltr" }}
                  >

                    <div className="mb-5 flex items-center gap-3">
                      <CalendarDays className="size-4 text-[var(--swiss-accent)]" />

                      <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-[var(--swiss-accent)]">
                        {milestone.date}
                      </span>
                    </div>

                    <h3 className="max-w-md text-l font-semibold leading-[1.1] tracking-[-0.04em] sm:text-3xl">
                      {milestone.title}
                    </h3>

                    <p className="mt-3 text-sm font-medium italic text-muted-foreground">
                      {milestone.role}
                    </p>

                    <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                      {milestone.description}
                    </p>

                    {/* <button
                      type="button"
                      onClick={() => setSelectedMilestone(milestone)}
                      className="mt-8 flex w-fit items-center gap-3 border-b border-[var(--swiss-accent)] pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:text-[var(--swiss-accent)]"
                    >
                      Explore Chapter

                      <ArrowUpRight className="size-4" />
                    </button> */}

                  </div>

                </article>
              );
            })}

          </div>
        </div>

      </div>

      {/* Memory Modal */}
      {selectedMilestone && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={() => setSelectedMilestone(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-modal-title"
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-7 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setSelectedMilestone(null)}
              aria-label="Close chapter"
              className="absolute right-5 top-5 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-5" />
            </button>

            <div className="mb-10 border-b border-border pb-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--swiss-accent)]">
                Chapter {selectedMilestone.id}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                {selectedMilestone.date}
              </p>
            </div>

            <h3
              id="story-modal-title"
              className="mb-5 pr-8 text-3xl font-semibold tracking-tight"
            >
              {selectedMilestone.title}
            </h3>

            <p className="mb-5 text-sm italic text-muted-foreground">
              {selectedMilestone.role}
            </p>

            <p className="text-sm leading-8 text-muted-foreground sm:text-base">
              {selectedMilestone.fullDescription}
            </p>

            <div className="mt-10 border-t border-border pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                The journey continues...
              </p>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
