import { motion, useReducedMotion } from "motion/react";
import { useMemo, type ElementType } from "react";

type TextLiftHoverProps = {
  label: string;
  as?: ElementType;
  className?: string;
  id?: string;
};

const letterVariants = {
  rest: { y: 0, rotate: 0 },
  hover: { y: -2.5, rotate: -0.8 },
};

/** A restrained, per-letter lift built with the Fancy Components motion stack. */
export const TextLiftHover = ({
  label,
  as: Tag = "span",
  className,
  id,
}: TextLiftHoverProps) => {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = useMemo(() => motion.create(Tag), [Tag]);

  if (prefersReducedMotion) {
    return (
      <Tag className={className} id={id}>
        {label}
      </Tag>
    );
  }

  return (
    <MotionTag
      id={id}
      className={className}
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      transition={{ staggerChildren: 0.012 }}
    >
      {label.split(/(\s+)/).map((part, partIndex) =>
        /^\s+$/.test(part) ? (
          <span key={`space-${partIndex}`}>{part}</span>
        ) : (
          <span
            key={`${part}-${partIndex}`}
            className="inline-block whitespace-nowrap"
          >
            {Array.from(part).map((letter, letterIndex) => (
              <motion.span
                key={`${letter}-${letterIndex}`}
                variants={letterVariants}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        )
      )}
    </MotionTag>
  );
};
