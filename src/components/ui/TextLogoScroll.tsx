
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

type LogoItem = {
    name: string;
    src: string;
};

type SkillGroup = {
    category: string;
    skills: string[];
};

type DisciplinePanel = {
    id: string;
    number: string;
    title: string;
    subtitle: string;
    description: string;
    tagline: string;
    logos: LogoItem[];
    skillGroups: SkillGroup[];
};

type SectionContent = {
    eyebrow: string;
    heading: string;
    description: string;
    footer: string;
};

type TechLogoProps = {
    logo: LogoItem;
    index: number;
    centerIndex: number;
    direction: number;
    scrollYProgress: any;
};

function TechLogo({
    logo,
    index,
    centerIndex,
    direction,
    scrollYProgress,
}: TechLogoProps) {
    const distanceFromCenter = index - centerIndex;

    const x = useTransform(
        scrollYProgress,
        [0, 1],
        [direction * (70 + Math.abs(distanceFromCenter) * 18), 0]
    );

    const rotate = useTransform(
        scrollYProgress,
        [0, 1],
        [direction * (35 + Math.abs(distanceFromCenter) * 12), 0]
    );

    const y = useTransform(
        scrollYProgress,
        [0, 1],
        [-Math.abs(distanceFromCenter) * 16, 0]
    );

    const scale = useTransform(
        scrollYProgress,
        [0, 1],
        [0.7, 1]
    );

    return (
        <motion.div
            style={{
                x,
                rotate,
                y,
                scale,
                transformOrigin: "center",
            }}
            className="group flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14"
        >
            <img
                src={logo.src}
                alt={logo.name}
                title={logo.name}
                loading="lazy"
                draggable={false}
                className="
                    h-6 w-6 object-contain
                    transition-transform duration-300
                    group-hover:scale-110
                    sh-810 sw-810
                "
            />
        </motion.div>
    );
}

function DisciplineCard({
    panel,
    direction,
    scrollYProgress,
}: {
    panel: DisciplinePanel;
    direction: number;
    scrollYProgress: any;
}) {
    const centerIndex = Math.floor(panel.logos.length / 2);

    const isTechnology = panel.id === "technology";

    return (
        <div
            className={`
        relative flex h-full flex-col overflow-hidden
        rounded-2xl border border-border
        p-5 sm:p-7 lg:p-8
        ${isTechnology
                    ? "bg-card"
                    : "bg-muted/40"
                }
      `}
        >
            {/* Panel Header */}
            <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--swiss-accent)]">
                    {panel.number} / {panel.title.toUpperCase()}
                </span>

                <span className="rounded-full border border-border px-3 py-1 font-mono text-[9px] text-muted-foreground">
                    {panel.subtitle}
                </span>
            </div>

            {/* Title */}
            <div className="mt-8">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {panel.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
                    {panel.description}
                </p>
            </div>

            {/* Logo Grid */}
            <div className="mt-9">
                <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Tools & Technologies
                    </span>

                    <span className="font-mono text-[10px] text-muted-foreground">
                        {String(panel.logos.length).padStart(2, "0")} TOOLS
                    </span>
                </div>

                <div
                    className="flex flex-wrap items-center justify-start gap-3 sm:gap-3.5"
                    style={{ perspective: "700px" }}
                >
                    {panel.logos.map((logo, index) => (
                        <TechLogo
                            key={logo.name}
                            logo={logo}
                            index={index}
                            centerIndex={centerIndex}
                            direction={direction}
                            scrollYProgress={scrollYProgress}
                        />
                    ))}
                </div>
            </div>

            {/* Skills */}
            {/* Skills */}
            <div className="mt-10 flex-1">
                <div className="mb-5 flex items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Areas of Expertise
                    </span>

                    <div className="h-px flex-1 bg-border" />
                </div>

                <div className="flex flex-wrap gap-2">
                    {panel.skillGroups.flatMap((group) => group.skills).map((skill) => (
                        <span
                            key={skill}
                            className="
                                rounded-full border border-border
                                bg-background px-3 py-1.5
                                text-[11px] text-muted-foreground
                                transition-colors duration-200
                                hover:border-[var(--swiss-accent)]
                                hover:text-foreground
                                "
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            {/* Panel Footer */}
            <div className="mt-10 border-t border-border pt-5">
                <p className="font-mono text-[9px] tracking-[0.18em] text-muted-foreground">
                    {panel.tagline}
                </p>
            </div>
        </div>
    );
}

export default function TechLogoScroll({
    logos: _logos,
    panels,
    content,
}: {
    logos?: LogoItem[];
    panels: DisciplinePanel[];
    content: SectionContent;
}) {
    const targetRef = useRef<HTMLElement | null>(null);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start 0.85", "center 0.5"],
    });

    return (
        <section
            ref={targetRef}
            className="
        relative w-full overflow-hidden
        bg-background text-foreground
        py-20 sm:py-28
      "
        >
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">

                {/* Main Heading */}
                <Reveal>
                    <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--swiss-accent)] sm:text-[11px]">
                            {content.eyebrow}
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
                            {content.heading}
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                            {content.description}
                        </p>
                    </div>
                </Reveal>

                {/* Two Discipline Panels */}
                <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
                    {panels.map((panel, index) => (
                        <DisciplineCard
                            key={panel.id}
                            panel={panel}
                            direction={index === 0 ? -1 : 1}
                            scrollYProgress={scrollYProgress}
                        />
                    ))}
                </div>

                {/* Bottom Caption */}
                <div className="mt-12 text-center">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground sm:text-[10px]">
                        {content.footer}
                    </p>
                </div>

            </div>
        </section>
    );
}
