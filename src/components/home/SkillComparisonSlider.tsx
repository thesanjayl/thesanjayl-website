
"use client";

import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeftRight, Code2, TrendingUp } from "lucide-react";

type Logo = {
    name: string;
    src: string;
};

const TECHNOLOGY_LOGOS: Logo[] = [
    { name: "React", src: "https://cdn.simpleicons.org/react" },
    { name: "Next.js", src: "https://cdn.simpleicons.org/nextdotjs" },
    { name: "TypeScript", src: "https://cdn.simpleicons.org/typescript" },
    { name: "JavaScript", src: "https://cdn.simpleicons.org/javascript" },
    { name: "HTML5", src: "https://cdn.simpleicons.org/html5" },
    { name: "Tailwind CSS", src: "https://cdn.simpleicons.org/tailwindcss" },
    { name: "Bootstrap", src: "https://cdn.simpleicons.org/bootstrap" },
    { name: "Node.js", src: "https://cdn.simpleicons.org/nodedotjs" },
    { name: "Python", src: "https://cdn.simpleicons.org/python" },
    { name: "Java", src: "https://cdn.simpleicons.org/openjdk" },
    { name: "PHP", src: "https://cdn.simpleicons.org/php" },
    { name: "MySQL", src: "https://cdn.simpleicons.org/mysql" },
    { name: "MongoDB", src: "https://cdn.simpleicons.org/mongodb" },
    { name: "PostgreSQL", src: "https://cdn.simpleicons.org/postgresql" },
    { name: "Firebase", src: "https://cdn.simpleicons.org/firebase" },
    { name: "Supabase", src: "https://cdn.simpleicons.org/supabase" },
    { name: "GitHub", src: "https://cdn.simpleicons.org/github" },
    { name: "Docker", src: "https://cdn.simpleicons.org/docker" },
    { name: "Vercel", src: "https://cdn.simpleicons.org/vercel" },
    { name: "Figma", src: "https://cdn.simpleicons.org/figma" },
];

const MARKETING_LOGOS: Logo[] = [
    { name: "Google Ads", src: "https://cdn.simpleicons.org/googleads" },
    { name: "Google Analytics", src: "https://cdn.simpleicons.org/googleanalytics" },
    { name: "Search Console", src: "https://cdn.simpleicons.org/googlesearchconsole" },
    { name: "Google Tag Manager", src: "https://cdn.simpleicons.org/googletagmanager" },
    { name: "Meta", src: "https://cdn.simpleicons.org/meta" },
    { name: "Instagram", src: "https://cdn.simpleicons.org/instagram" },
    { name: "Facebook", src: "https://cdn.simpleicons.org/facebook" },
    { name: "YouTube", src: "https://cdn.simpleicons.org/youtube" },
    { name: "WordPress", src: "https://cdn.simpleicons.org/wordpress" },
    { name: "Mailchimp", src: "https://cdn.simpleicons.org/mailchimp" },
    { name: "Semrush", src: "https://cdn.simpleicons.org/semrush" },
    { name: "HubSpot", src: "https://cdn.simpleicons.org/hubspot" },
    { name: "Hootsuite", src: "https://cdn.simpleicons.org/hootsuite" },
    { name: "Buffer", src: "https://cdn.simpleicons.org/buffer" },
    { name: "Shopify", src: "https://cdn.simpleicons.org/shopify" },
    { name: "Brevo", src: "https://cdn.simpleicons.org/brevo" },
    { name: "Pinterest", src: "https://cdn.simpleicons.org/pinterest" },
];

const TECHNOLOGY_SKILLS = [
    "Frontend Development",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML & CSS",
    "Tailwind CSS",
    "Backend Development",
    "Node.js",
    "Python",
    "API Integration",
    "Database Management",
    "MongoDB",
    "Git & GitHub",
    "UI/UX Design",
];

const MARKETING_SKILLS = [
    "Digital Marketing",
    "Search Engine Optimization",
    "Technical SEO",
    "Keyword Research",
    "On-Page SEO",
    "Google Ads",
    "Meta Ads",
    "Paid Advertising",
    "Campaign Management",
    "Google Analytics 4",
    "Google Search Console",
    "Google Tag Manager",
    "Content Strategy",
    "Social Media Marketing",
];

const SPRING_CONFIG = {
    stiffness: 300,
    damping: 35,
    mass: 0.8,
};


function LogoGrid({ logos }: { logos: Logo[] }) {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-center gap-3 sm:gap-4">
            {logos.map((logo, index) => (
                <motion.div
                    key={logo.name}
                    initial={{
                        opacity: 0,
                        y: 12,
                        scale: 0.9,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.35,
                        delay: index * 0.025,
                        ease: "easeOut",
                    }}
                    whileHover={{
                        y: -5,
                        scale: 1.08,
                    }}
                    whileTap={{ scale: 0.95 }}
                    title={logo.name}
                    className="
                        group flex h-11 w-11 cursor-pointer
                        items-center justify-center
                        rounded-xl border border-border
                        bg-background/80
                        shadow-sm
                        transition-colors duration-200
                        hover:border-[var(--swiss-accent)]
                        hover:bg-[var(--swiss-accent)]/10
                        hover:shadow-md
                        sm:h-12 sm:w-12
                    "
                >
                    <img
                        src={logo.src}
                        alt={logo.name}
                        loading="lazy"
                        draggable={false}
                        className="
                            h-5 w-5 object-contain
                            opacity-75
                            transition-all duration-200
                            group-hover:scale-110
                            group-hover:opacity-100
                            sm:h-6 sm:w-6
                        "
                    />
                </motion.div>
            ))}
        </div>
    );
}



function SkillPills({ skills }: { skills: string[] }) {
    return (
        <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-2">
            {skills.map((skill) => (
                <motion.span
                    key={skill}
                    whileHover={{
                        y: -2,
                        scale: 1.03,
                    }}
                    className="
                        cursor-default rounded-full
                        border border-border
                        bg-background/70
                        px-3 py-1.5
                        text-[10px] font-medium
                        text-muted-foreground
                        transition-all duration-200
                        hover:border-[var(--swiss-accent)]
                        hover:bg-[var(--swiss-accent)]/10
                        hover:text-foreground
                        sm:text-xs
                    "
                >
                    {skill}
                </motion.span>
            ))}
        </div>
    );
}


function DisciplineContent({
    type,
}: {
    type: "technology" | "marketing";
}) {
    const isTech = type === "technology";

    const logos = isTech ? TECHNOLOGY_LOGOS : MARKETING_LOGOS;
    const skills = isTech ? TECHNOLOGY_SKILLS : MARKETING_SKILLS;

    return (
        <div className={`flex h-full min-w-0 flex-col justify-center p-3 sm:p-5 lg:p-6 ${isTech ? "bg-card" : "bg-muted/40"}`}>
            {/* Heading */}
            <div className="mb-5 text-center">
                {/* <div className="mb-3 flex items-center justify-center gap-2 text-muted-foreground">
                    {isTech ? (
                        <Code2 size={16} />
                    ) : (
                        <TrendingUp size={16} />
                    )}

                    <span className="text-xs font-medium">
                        {isTech ? "The Builder" : "The Strategist"}
                    </span>
                </div> */}

                <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-3xl">
                    {isTech ? "Technology." : "Marketing."}
                </h3>

                <p className="mx-auto mt-2 max-w-lg text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                    {isTech
                        ? "Building digital experiences through development, engineering, and creative problem-solving."
                        : "Growing digital businesses through marketing strategies, audience understanding, and data-driven decisions."}
                </p>
            </div>


            {/* Logos */}
            <div className="mb-5 text-center">
                {/* <div className="mb-5 flex items-center justify-center">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                        Tools & Platforms
                    </span>
                </div> */}

                <LogoGrid logos={logos} />
            </div>

            {/* Skills */}
            <div className="text-center">
                <div className="mb-4 flex items-center justify-center gap-3">
                    <div className="h-px flex-1 bg-border" />

                    <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                        Areas of Expertise
                    </span>

                    <div className="h-px flex-1 bg-border" />
                </div>

                <SkillPills skills={skills} />
            </div>


            {/* Footer */}
            <div className="mt-5 border-t border-border pt-3 text-center">
                <p className="font-mono text-[9px] tracking-[0.16em] text-muted-foreground">
                    {isTech
                        ? "DESIGN · DEVELOP · BUILD · DEPLOY"
                        : "STRATEGIZE· IMPLEMENT · ANALYSE · GROW"}
                </p>
            </div>
        </div>
    );
}

export default function SkillComparisonSlider() {
    const containerRef = useRef<HTMLDivElement>(null);

    const [position, setPosition] = useState(50);

    const rawPosition = useMotionValue(50);

    const smoothPosition = useSpring(
        rawPosition,
        SPRING_CONFIG
    );

    const clipPath = useTransform(
        smoothPosition,
        (value) => `inset(0 ${100 - value}% 0 0)`
    );

    const dividerPosition = useTransform(
        smoothPosition,
        (value) => `${value}%`
    );

    const updatePosition = (clientX: number) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();

        const percentage =
            ((clientX - rect.left) / rect.width) * 100;

        const nextPosition = Math.min(
            100,
            Math.max(0, percentage)
        );

        rawPosition.set(nextPosition);
        setPosition(nextPosition);
    };

    const handlePointerDown = (
        event: React.PointerEvent<HTMLButtonElement>
    ) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        updatePosition(event.clientX);
    };

    const handlePointerMove = (
        event: React.PointerEvent<HTMLButtonElement>
    ) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            updatePosition(event.clientX);
        }
    };

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLButtonElement>
    ) => {
        let nextPosition = position;

        if (event.key === "ArrowLeft") {
            nextPosition -= 5;
        } else if (event.key === "ArrowRight") {
            nextPosition += 5;
        } else if (event.key === "Home") {
            nextPosition = 0;
        } else if (event.key === "End") {
            nextPosition = 100;
        } else {
            return;
        }

        event.preventDefault();

        nextPosition = Math.min(100, Math.max(0, nextPosition));

        setPosition(nextPosition);
        rawPosition.set(nextPosition);
    };

    return (
        <section className="w-full overflow-hidden bg-background py-8 text-foreground sm:py-6">
            <div className="mx-auto w-full max-w-[1600px] px-2 sm:px-4 lg:px-6">

                {/* Section Heading */}
                <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--swiss-accent)] sm:text-[11px]">
                        MORE THAN ONE DISCIPLINE
                    </p>

                    <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
                        I Build<span className="text-[var(--swiss-accent)]">.</span> I Market<span className="text-[var(--swiss-accent)]">.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
                        Combining technology, creativity, and marketing
                        to turn ideas into meaningful digital experiences
                        and business opportunities.
                    </p>
                </div>

                {/* Comparison Slider */}
                <div ref={containerRef} className="relative isolate mx-auto min-h-[480px] sm:min-h-[540px] w-full max-w-4xl overflow-hidden rounded-2xl border border-border shadow-xl shadow-black/5">                    <div className="absolute inset-0">
                    <DisciplineContent type="marketing" />
                </div>

                    {/* Overlay Layer: Technology */}
                    <motion.div
                        className="absolute inset-0 z-10"
                        style={{ clipPath }}
                    >
                        <DisciplineContent type="technology" />
                    </motion.div>

                    {/* Draggable Divider */}
                    <motion.div
                        className="
              pointer-events-none absolute inset-y-0 z-20
              w-px bg-foreground/60
            "
                        style={{ left: dividerPosition }}
                    >
                        {/* Divider Handle */}
                        <button
                            type="button"
                            role="slider"
                            aria-label="Compare technology and marketing"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(position)}
                            aria-valuetext={`${Math.round(position)} percent technology visible`}
                            onPointerDown={handlePointerDown}
                            onPointerMove={handlePointerMove}
                            onKeyDown={handleKeyDown}
                            className="
                pointer-events-auto absolute left-1/2 top-1/2
                flex h-12 w-12 -translate-x-1/2 -translate-y-1/2
                touch-none cursor-col-resize
                items-center justify-center
                rounded-full border border-border
                bg-background text-foreground
                shadow-lg
                transition-transform duration-200
                hover:scale-110
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--swiss-accent)]
                sm:h-14 sm:w-14
              "
                        >
                            <ArrowLeftRight size={20} strokeWidth={1.8} />
                        </button>
                    </motion.div>

                    {/* Side Labels */}
                    <div className="pointer-events-none absolute inset-x-0 top-4 z-30 flex justify-between px-4 sm:px-6">
                        <span className="rounded-full border border-border bg-background/90 px-3 py-1.5 font-mono text-[8px] tracking-widest text-foreground shadow-sm backdrop-blur-sm sm:text-[9px]">
                            TECHNOLOGY
                        </span>

                        <span className="rounded-full border border-border bg-background/90 px-3 py-1.5 font-mono text-[8px] tracking-widest text-foreground shadow-sm backdrop-blur-sm sm:text-[9px]">
                            MARKETING
                        </span>
                    </div>
                </div>

                {/* Footer */}
                {/* <p className="mt-10 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    TWO DISCIPLINES. ONE CREATIVE MINDSET.
                </p> */}

            </div>
        </section>
    );
}
