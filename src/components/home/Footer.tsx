
"use client";

import { Copy, Check } from "lucide-react";
import { useState, useRef } from "react";
import { useInView } from "framer-motion";
import { SocialLinks } from "@/components/social/SocialLinks";
import { Signature } from "@/components/ui/signature";




export function Footer() {
  const signatureRef = useRef<HTMLDivElement>(null);

  const signatureInView = useInView(signatureRef, {
    amount: 0.7,
    once: true,
  });

  return (
    <>
      {/* NORMAL FOOTER */}
      <footer className="relative z-10 border-t border-border/80 bg-background">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="flex items-center justify-center">
            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <SocialLinks />
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY SIGNATURE REVEAL */}
      <section
        className="relative z-0 h-[250px]"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        }}
      >
        <div className="fixed bottom-0 left-0 h-[250px] w-full">
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#EAE8E1] px-6 text-center dark:bg-[#171717]">

            <div
              ref={signatureRef}
              className="relative z-10 flex flex-col items-center gap-4"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-black/50 dark:text-white/40">
                Design & Developed by
              </span>

              <a
                href="https://thesanjayl.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Sanjay L's portfolio"
                className="inline-flex items-center justify-center transition-opacity duration-500 hover:opacity-70"
              >
                {signatureInView && (
                  <Signature
                    text="Sanjay L"
                    fontSize={28}
                    duration={3}
                    color="var(--swiss-accent)"
                    className="h-auto"
                  />
                )}
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
