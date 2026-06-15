"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

type Token =
  | { type: "word"; text: string }
  | { type: "br" };

const tokens: Token[] = [
  { type: "word", text: "Tired" },
  { type: "word", text: "of" },
  { type: "word", text: "slow" },
  { type: "word", text: "websites" },
  { type: "word", text: "and" },
  { type: "word", text: "outdated" },
  { type: "word", text: "systems?" },
  { type: "br" },
  { type: "word", text: "At" },
  { type: "word", text: "Megatha" },
  { type: "word", text: "Tech," },
  { type: "word", text: "we" },
  { type: "word", text: "build" },
  { type: "word", text: "web" },
  { type: "word", text: "solutions" },
  { type: "word", text: "and" },
  { type: "word", text: "AI" },
  { type: "word", text: "products" },
  { type: "br" },
  { type: "word", text: "that" },
  { type: "word", text: "actually" },
  { type: "word", text: "move" },
  { type: "word", text: "your" },
  { type: "word", text: "business" },
  { type: "word", text: "forward." },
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
  const windowSize = 2 / wordCount;
  const start = (index / wordCount) * 0.75;
  const end = Math.min(1, start + windowSize);

  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const blur = useTransform(scrollYProgress, [start, end], [8, 0]);
  const blurFilter = useTransform(blur, (v) => `blur(${v}px)`);

  return (
    <motion.span
      style={{ opacity, filter: blurFilter }}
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
    offset: ["start 0.8", "center 0.4"],
  });

  let wordIdx = 0;

  return (
    <div ref={containerRef} className="flex flex-col items-center justify-center text-center py-[180px] px-10 max-[480px]:py-20">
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