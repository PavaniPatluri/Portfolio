import React, { useState, useEffect, useRef } from "react";
import { useInView } from "motion/react";

interface TypeWriterProps {
  text?: string;
  words?: string[];
  typingSpeed?: number;
  loop?: boolean;
  className?: string;
  cursorClassName?: string;
  showCursor?: boolean;
}

export const TypeWriter = ({
  text,
  words = ["Design.", "Build.", "Ship.", "Scale."],
  typingSpeed = 45,
  loop = false,
  className = "",
  cursorClassName = "text-lime-400",
  showCursor = true,
}: TypeWriterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const items = text ? [text] : words;
  const shouldLoop = text ? loop : true;

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isInView || isPaused || isComplete) return;

    const targetWord = items[currentWordIndex] ?? "";

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentText.length < targetWord.length) {
            setCurrentText(targetWord.slice(0, currentText.length + 1));
          } else if (shouldLoop) {
            setIsPaused(true);
            setTimeout(() => {
              setIsPaused(false);
              setIsDeleting(true);
            }, 1800);
          } else {
            setIsComplete(true);
          }
        } else {
          if (currentText.length > 0) {
            setCurrentText(currentText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentWordIndex((prev) => (prev + 1) % items.length);
          }
        }
      },
      isDeleting ? typingSpeed * 0.5 : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [isInView, currentText, isDeleting, isPaused, isComplete, currentWordIndex, items, typingSpeed, shouldLoop]);

  return (
    <span ref={ref} className={`inline ${className}`}>
      <span>{currentText}</span>
      {showCursor && !isComplete && (
        <span className={`inline-block animate-pulse ml-0.5 font-normal ${cursorClassName}`}>
          |
        </span>
      )}
    </span>
  );
};

export default TypeWriter;
