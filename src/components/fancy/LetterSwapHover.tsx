import { motion, useReducedMotion } from "motion/react";
import { useMemo, type ElementType } from "react";

type LetterSwapHoverProps = {
  label: string;
  as?: ElementType;
  className?: string;
  id?: string;
};

const originalLetter = {
  rest: { y: "0%" },
  hover: { y: "-105%" },
};

const duplicateLetter = {
  rest: { y: "105%" },
  hover: { y: "0%" },
};

/** Fancy Components' letter-swap hover pattern, adapted for this app's headings. */
export const LetterSwapHover = ({
  label,
  as: Tag = "span",
  className,
  id,
}: LetterSwapHoverProps) => {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = useMemo(() => motion.create(Tag), [Tag]);

  if (prefersReducedMotion) {
    return (
      <Tag className={className} id={id}>
        {label}
      </Tag>
    );
  }

  const words = label.split(/(\s+)/);

  return (
    <MotionTag
      id={id}
      className={className}
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      whileFocus="hover"
      transition={{ staggerChildren: 0.022, staggerDirection: 1 }}
    >
      {words.map((word, wordIndex) =>
        /^\s+$/.test(word) ? (
          <span key={`space-${wordIndex}`}>{word}</span>
        ) : (
          <span
            key={`${word}-${wordIndex}`}
            className="inline-block whitespace-nowrap"
          >
            {Array.from(word).map((letter, letterIndex) => (
              <span
                key={`${letter}-${letterIndex}`}
                className="inline-grid overflow-hidden align-bottom"
                style={{ lineHeight: 1.08 }}
              >
                <motion.span
                  variants={originalLetter}
                  transition={{ type: "spring", duration: 0.42, bounce: 0.12 }}
                  className="col-start-1 row-start-1"
                >
                  {letter}
                </motion.span>
                <motion.span
                  variants={duplicateLetter}
                  transition={{ type: "spring", duration: 0.42, bounce: 0.12 }}
                  className="col-start-1 row-start-1"
                  aria-hidden="true"
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </span>
        )
      )}
    </MotionTag>
  );
};
