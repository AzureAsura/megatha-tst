"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

type Token =
  | { type: "word"; text: string }
  | { type: "emoji"; src: string; alt: string }
  | { type: "br" };

const tokens: Token[] = [
  { type: "word", text: "Tired" },
  { type: "word", text: "of" },
  { type: "word", text: "that" },
  { type: "word", text: "bad" },
  { type: "word", text: "eyelash" },
  { type: "word", text: "or" },
  { type: "word", text: "manicure" },
  { type: "word", text: "service?" },
  { type: "br" },
  { type: "word", text: "We" },
  { type: "word", text: "get" },
  { type: "word", text: "it" },
  {
    type: "emoji",
    src: "https://sody.app/_image?href=%2F_astro%2Fface-exhaling.Bugb7qJx.png&w=24&h=24&f=webp",
    alt: "Face Exhaling",
  },
  { type: "word", text: "." },
  { type: "word", text: "Finding" },
  { type: "word", text: "the" },
  { type: "word", text: "right" },
  { type: "word", text: "home-based" },
  { type: "word", text: "salon" },
  { type: "word", text: "can" },
  { type: "word", text: "be" },
  { type: "word", text: "a" },
  { type: "word", text: "frustrating" },
  { type: "word", text: "journey." },
  { type: "br" },
  { type: "word", text: "That's" },
  { type: "word", text: "where" },
  { type: "word", text: "Sody" },
  {
    type: "emoji",
    src: "https://sody.app/_image?href=%2F_astro%2Fwaving.B4ht_c9X.png&w=24&h=24&f=webp",
    alt: "Waving Hand",
  },
  { type: "word", text: "comes" },
  { type: "word", text: "in" },
  { type: "word", text: "-" },
  { type: "word", text: "your" },
  { type: "word", text: "salon" },
  { type: "word", text: "discovery" },
  { type: "word", text: "BFF!" },
];

const wordCount = tokens.filter((t) => t.type === "word").length;

function AnimatedWord({
  text,
  index,
  scrollYProgress,
}: {
  text: string;
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const start = index / wordCount;
  const end = Math.min(1, (index + 1) / wordCount);
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block"
    >
      {text}&nbsp;
    </motion.span>
  );
}

export default function ScrollParagraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 1", "end 0"],
  });

  let wordIdx = 0;

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center text-center py-[180px] px-10 max-[480px]:py-20"
    >
      <div className="flex flex-col items-center justify-center max-w-[650px] text-center">
        <p
          className="text-[42px] font-extrabold text-black tracking-[-2px] leading-[1.2] max-[480px]:text-[28px] max-[480px]:tracking-[-1.5px]"
          style={{ margin: 0 }}
        >
          {tokens.map((token, i) => {
            if (token.type === "br") {
              return (
                <span key={i} className="block my-[0.5em]" aria-hidden="true" />
              );
            }
            if (token.type === "emoji") {
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={token.src}
                  alt={token.alt}
                  className="inline h-[1em] w-auto align-[-0.1em] mx-[0.1em]"
                />
              );
            }
            // word
            const idx = wordIdx++;
            return (
              <AnimatedWord
                key={i}
                text={token.text}
                index={idx}
                scrollYProgress={scrollYProgress}
              />
            );
          })}
        </p>
      </div>
    </div>
  );
}
