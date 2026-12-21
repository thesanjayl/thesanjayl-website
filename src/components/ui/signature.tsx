
"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import * as opentype from "opentype.js";
import { load } from "opentype.js";
import { cn } from "@/lib/utils";

interface SignatureProps {
  text?: string;
  color?: string;
  fontSize?: number;
  duration?: number;
  delay?: number;
  className?: string;
  inView?: boolean;
  once?: boolean;
  fontUrl?: string;
}

export function Signature({
  text = "Signature",
  color = "currentColor",
  fontSize = 32,
  duration = 2,
  delay = 0,
  className,
  inView = false,
  once = true,
  fontUrl = "/LastoriaBoldRegular.otf",
}: SignatureProps) {
  const [pathData, setPathData] = useState("");
  const [viewBox, setViewBox] = useState("0 0 300 100");
  const [dimensions, setDimensions] = useState({
    width: 300,
    height: 100,
  });

  const id = useId();

  useEffect(() => {
    let cancelled = false;


    async function loadFont() {
      try {
        const response = await fetch(fontUrl);

        if (!response.ok) {
          throw new Error(`Font request failed: ${response.status}`);
        }

        const buffer = await response.arrayBuffer();

        if (cancelled) return;

        // opentype.js v2 parsing API
        const font = opentype.parse(buffer);

        if (!font) {
          throw new Error("Unable to parse font file");
        }

        const path = font.getPath(
          text,
          0,
          fontSize * 1.5,
          fontSize
        );

        const bounds = path.getBoundingBox();
        const padding = fontSize * 0.2;

        const x = bounds.x1 - padding;
        const y = bounds.y1 - padding;

        const width = Math.max(
          1,
          bounds.x2 - bounds.x1 + padding * 2
        );

        const height = Math.max(
          1,
          bounds.y2 - bounds.y1 + padding * 2
        );

        setPathData(path.toPathData(3));
        setViewBox(`${x} ${y} ${width} ${height}`);
        setDimensions({ width, height });

      } catch (error) {
        console.error("Signature font loading failed:", error);
      }
    }


    loadFont();

    return () => {
      cancelled = true;
    };
  }, [text, fontSize, fontUrl]);

  if (!pathData) {
    return <div style={{ width: 300, height: fontSize * 2 }} />;
  }

  return (
    <motion.svg
      key={id}
      xmlns="http://www.w3.org/2000/svg"
      width={dimensions.width}
      height={dimensions.height}
      viewBox={viewBox}
      fill="none"
      className={cn("block overflow-visible", className)}
      initial={{ opacity: 1 }}
      animate={inView ? undefined : { opacity: 1 }}
      whileInView={inView ? { opacity: 1 } : undefined}
      viewport={{ once }}
      role="img"
      aria-label={text}
    >
      <motion.path
        d={pathData}
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={inView ? undefined : { pathLength: 1 }}
        whileInView={inView ? { pathLength: 1 } : undefined}
        viewport={{ once }}
        transition={{
          pathLength: {
            duration,
            delay,
            ease: "easeInOut",
          },
        }}
      />
    </motion.svg>
  );
}
