
"use client";

import { cn } from "@/lib/utils";
import {
    motion,
    useScroll,
    useTransform,
    useMotionTemplate,
} from "framer-motion";
import { Lightbulb, FlaskConical, Layers3, } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

const IMAGE_SRC = "/asset/spacex.jpg";

const CARDS = [
    {
        title: "Stay Curious.",
        description:
            "Question the ordinary. Explore beyond the obvious. Great ideas begin with curiosity and a willingness to see things differently.",
        bgColor: "#171717",
        textColor: "#ffffff",
        icon: Lightbulb,
    },
    {
        title: "Think. Experiment. Create.",
        description:
            "I turn curiosity into creative concepts, experimenting with design, code, and technology to bring unexpected ideas to life.",
        bgColor: "#252525",
        textColor: "#ffffff",
        icon: FlaskConical,
    },
    {
        title: "Make It Meaningful.",
        description:
            "Building thoughtful digital experiences where creativity meets technology, with every detail serving a purpose.",
        bgColor: "#333333",
        textColor: "#ffffff",
        icon: Layers3,
    },
];

// ==========================================
// COMPONENT
// ==========================================

interface ScrollSplitCardProps {
    className?: string;
    containerRef?: React.RefObject<HTMLElement | null>;
}

export function ScrollSplitCard({
    className,
    containerRef: externalContainerRef,
}: ScrollSplitCardProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        container: externalContainerRef,
        offset: ["start start", "end end"],
    });

    const leftX = useTransform(
        scrollYProgress,
        [0, 0.4, 0.8],
        [0, -48, -24]
    );

    const rightX = useTransform(
        scrollYProgress,
        [0, 0.4, 0.8],
        [0, 48, 24]
    );

    const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.9]);

    const rotateY = useTransform(scrollYProgress, [0.4, 0.8], [0, 180]);

    const rotateZLeft = useTransform(scrollYProgress, [0.4, 0.8], [0, 6]);
    const rotateZRight = useTransform(scrollYProgress, [0.4, 0.8], [0, -6]);

    const borderRadiusLeft = useTransform(
        scrollYProgress,
        [0, 0.2],
        ["16px 0px 0px 16px", "16px 16px 16px 16px"]
    );

    const borderRadiusMiddle = useTransform(
        scrollYProgress,
        [0, 0.2],
        ["0px", "16px 16px 16px 16px"]
    );

    const borderRadiusRight = useTransform(
        scrollYProgress,
        [0, 0.2],
        ["0px 16px 16px 0px", "16px 16px 16px 16px"]
    );

    const borderOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 0.2]);
    const shadowOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 0.4]);

    const boxShadow = useMotionTemplate`
        inset 0 1px 1px rgba(255, 255, 255, ${borderOpacity}),
        inset 0 -24px 48px rgba(0, 0, 0, ${shadowOpacity}),
        0 25px 50px -12px rgba(0, 0, 0, ${shadowOpacity})
    `;

    const cardsY = useTransform(scrollYProgress, [0.8, 1], [0, -200]);

    const textOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
    const textY = useTransform(scrollYProgress, [0.8, 1], [40, 0]);

    const startTextOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
    const startTextY = useTransform(scrollYProgress, [0, 0.1], [0, 20]);

    return (
        <div
            ref={containerRef}
            className={cn("relative h-[500vh] w-full", className)}
        >
            <Reveal>
                <div className="pt-20 text-center">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--swiss-accent)]">
                        Running on curiosity
                    </p>

                    <h2
                        id="contact-heading"
                        className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
                    >
                        Please Wait, Loading <span className="text-[var(--swiss-accent)]">...</span>
                    </h2>
                </div>
            </Reveal>
            <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden [perspective:1200px]">
                {/* Cards */}
                <motion.div
                    style={{
                        scale,
                        y: cardsY,
                        transformStyle: "preserve-3d",
                    }}
                    className="relative flex h-[400px] w-full max-w-4xl px-4"
                >
                    {CARDS.map((card, i) => (
                        <motion.div
                            key={i}
                            className="relative h-full flex-1 transition-transform duration-500 ease-out hover:-translate-y-2"
                            style={{
                                x: i === 0 ? leftX : i === 2 ? rightX : 0,
                                rotateY,
                                rotateZ:
                                    i === 0
                                        ? rotateZLeft
                                        : i === 2
                                            ? rotateZRight
                                            : 0,
                                zIndex: i,
                                transformStyle: "preserve-3d",
                            }}
                        >
                            {/* Front Side: Split Image */}
                            <motion.div
                                className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
                                style={{
                                    zIndex: 2,
                                    borderRadius:
                                        i === 0
                                            ? borderRadiusLeft
                                            : i === 2
                                                ? borderRadiusRight
                                                : borderRadiusMiddle,
                                    boxShadow,
                                }}
                            >
                                <div
                                    className="absolute inset-0 h-full w-[300%]"
                                    style={{
                                        left: `${-100 * i}%`,
                                        backgroundImage: `url(${IMAGE_SRC})`,
                                        backgroundSize: "100% 100%",
                                        backgroundPosition: "center",
                                    }}
                                />
                            </motion.div>


                            {/* Back Side: Interactive Content */}
                            <motion.div
                                className={cn(
                                    "group/card absolute inset-0 overflow-hidden flex flex-col justify-end p-8",
                                    "[backface-visibility:hidden] will-change-transform",
                                    "border border-white/5 bg-gradient-to-br from-white/10 to-transparent",
                                    "shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-24px_48px_rgba(0,0,0,0.2)]"
                                )}
                                style={{
                                    backgroundColor: card.bgColor,
                                    color: card.textColor,
                                    transform: "rotateY(180deg)",
                                    zIndex: 1,
                                    borderRadius:
                                        i === 0
                                            ? borderRadiusLeft
                                            : i === 2
                                                ? borderRadiusRight
                                                : borderRadiusMiddle,
                                    boxShadow,
                                }}
                            >
                                {/* Noise Overlay */}
                                <div
                                    className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
                                    style={{
                                        backgroundImage:
                                            'url("https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png?width=256&height=256")',
                                        backgroundRepeat: "repeat",
                                    }}
                                />

                                {/* Hover Glow */}
                                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--swiss-accent)] opacity-0 blur-[90px] transition-opacity duration-700 group-hover/card:opacity-20" />

                                {/* Icon */}
                                <div className="relative z-10 mb-auto">
                                    <card.icon
                                        size={34}
                                        strokeWidth={1.3}
                                        className="text-white/80 transition-all duration-500 ease-out group-hover/card:scale-125 group-hover/card:rotate-[-8deg] group-hover/card:text-[var(--swiss-accent)]"
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="relative z-10 mb-4 text-2xl font-medium leading-tight transition-transform duration-500 ease-out group-hover/card:translate-x-1">
                                    {card.title}
                                </h3>

                                {/* Description */}
                                <p className="relative z-10 text-sm leading-relaxed text-white/70 transition-all duration-500 ease-out group-hover/card:translate-y-[-3px] group-hover/card:text-white">
                                    {card.description}
                                </p>

                                {/* Bottom Accent Line */}
                                <div className="absolute bottom-0 left-8 right-8 h-px origin-left scale-x-0 bg-[var(--swiss-accent)] transition-transform duration-700 ease-out group-hover/card:scale-x-100" />
                            </motion.div>

                        </motion.div>
                    ))}
                </motion.div>

                {/* Ending Text */}
                <motion.div
                    className="absolute bottom-[20%] left-0 right-0 text-center"
                    style={{
                        opacity: textOpacity,
                        y: textY,
                    }}
                >
                </motion.div>
            </div>
        </div>
    );
}
