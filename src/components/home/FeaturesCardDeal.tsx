
"use client";

import type { ReactNode } from "react";
import { CardDeal, type DealCard } from "@/components/ui/CardDeal";

const settings = {
  tint: "currentColor",
  curl: 100,
};

/** A gentle entrance animation. */
function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
      }}
    >
      <style>{`
        @keyframes rh-rise {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          @keyframes rh-rise {
            from { opacity: 0; }
          }
        }
      `}</style>
      {children}
    </div>
  );
}

const ITEMS = [
  { title: "Design", line: "Brand, product and site, in one pass." },
  { title: "Build", line: "Fast, accessible code you can keep." },
  { title: "Launch", line: "Live on your own domain within the week." },
  { title: "Care", line: "Small fixes whenever you need them." },
];


const CARDS: DealCard[] = ITEMS.map((c) => ({
  label: `${c.title}: ${c.line}`,
  content: (
    <div className="h-full w-full bg-[#040a26] text-white dark:bg-white dark:text-[#0a0a0b] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[8cqw] leading-none font-medium tracking-[-0.03em]">
          {c.title}
        </span>

        <span className="max-w-[62%] text-[3.8cqw] leading-[1.3] text-white/65 dark:text-black/60">
          {c.line}
        </span>
      </div>
    </div>
  ),
}));



function DemoContent(props: Partial<typeof settings> = {}) {
  const v = { ...settings, ...props };

  return (
    <div className="bg-[#040a26] text-white dark:bg-white dark:text-[#0a0a0b]">
      <CardDeal
        cards={CARDS}
        tint="currentColor"
        curl={Number(v.curl)}
      >
        {/* Opposite theme background */}
        <div className="absolute inset-0 bg-[#040a26] dark:bg-white" />

        {/* Theme-aware atmospheric glow */}
        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: "calc(0.08 + var(--form) * 0.92)",
            translate: "0 calc((1 - var(--form)) * 18svh)",
          }}
        >
          <div
            className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#ffffff_0%,#ffffff_12%,#a5a5a5_30%,#555555_48%,#222222_68%,#040a26_85%,transparent_96%)] dark:bg-[radial-gradient(55%_62%_at_50%_100%,#000000_0%,#eeeeee_12%,#cccccc_30%,#aaaaaa_48%,#ffffff_68%,#ffffff_85%,transparent_96%)]"
          />
        </div>

        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(4,10,38,0)_0%,rgba(4,10,38,0.1)_25%,rgba(4,10,38,0.4)_55%,rgba(4,10,38,0.85)_82%,#040a26_100%)] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.4)_55%,rgba(255,255,255,0.85)_82%,#fff_100%)]"
          style={{
            opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)",
          }}
        />

        {/* Hero heading */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <Rise>
            <h2
              className="text-[clamp(1.8rem,4.5vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-balance"
              style={{
                opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
                translate:
                  "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
                filter:
                  "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
              }}
            >
              <span className="block">Four Things, Done Well.</span>
              <span className="block text-white/55 dark:text-black/45">
                Scroll to Deal Them.
              </span>
            </h2>
          </Rise>
        </div>
      </CardDeal>
    </div>
  );
}



/** Feature card deal section. */
export default function FeaturesCardDeal(
  props: Partial<typeof settings> = {}
) {
  return (
    <div className="min-h-svh w-full bg-[#040a26] dark:bg-white">
      <DemoContent {...props} />
    </div>
  );
}

