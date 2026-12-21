"use client";
import { motion } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";
import TechText from "@/components/ui/TechText";
import { FlowButton } from "@/components/ui/FlowButton";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:px-12 lg:pt-10 lg:pb-32"
    >
      <Reveal immediate delay={0}>
        <div className="mx-auto mb-14 flex w-full max-w-7xl flex-wrap items-center justify-center gap-4 border-b border-border/80 pb-5 text-center">
          <div className="inline-flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/75 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Available for Q1 Collaborations</span>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center text-center">

        {/* HERO HEADING */}
        <Reveal immediate delay={0.06}>
          <div id="hero-heading" className="w-full max-w-5xl">
            <div className="mt-4 w-full text-[64px] font-bold leading-none tracking-[-0.05em] text-foreground sm:text-[100px] lg:text-[80px]">
              Get Bored?
            </div>

            <div className="-mt-5 h-[75px] w-full sm:h-[100px] lg:h-[115px]">
              <TechText
                text="Build Something"
                fontWeight={500}
                fontSize={80}
                letterSpacing={-0.05}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={12}
                intro="none"
                guides={false}
                color="currentColor"
                accentColor="currentColor"
                align="center"
                draggable={false}
                clickKick={true}
                sweep={true}
                speed={0.8}
              />
            </div>
          </div>
        </Reveal>

        {/* CREATIVE DESCRIPTION */}
        <Reveal immediate delay={0.14}>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We've become so entertained that we've forgotten how to{" "}
            <span className="relative mx-1 inline-block whitespace-nowrap font-medium text-foreground">
              be creative.

              <svg
                viewBox="0 0 286 73"
                fill="none"
                className="pointer-events-none absolute -inset-x-3 -inset-y-3 h-[calc(100%+24px)] w-[calc(100%+24px)] overflow-visible"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{
                    duration: 1.25,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                  d="M142.293 1C106.854 16.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 29.5633 73.2652 122.688 71.7518C215.814 70.2384 316.298 70.689 275.761 38.0785C230.14 1.37835 97.0503 24.4575 52.9384 1"
                  stroke="var(--swiss-accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>
        </Reveal>

        {/* CTA */}
        <Reveal immediate delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#contact">
              <FlowButton text="Build with Sanjay" />
            </a>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
