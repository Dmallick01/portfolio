"use client";

import { useEffect, useState } from "react";

interface TypeWriterProps {
  texts: string[];
  className?: string;
}

export default function TypeWriter({ texts, className = "" }: TypeWriterProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const fullText = texts[currentIndex];
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    if (isPaused) {
      const timer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseTime);
      return () => clearTimeout(timer);
    }

    if (isDeleting) {
      if (displayText === "") {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % texts.length);
        return;
      }
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev.slice(0, -1));
      }, typeSpeed);
      return () => clearTimeout(timer);
    }

    if (displayText === fullText) {
      setIsPaused(true);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText(fullText.slice(0, displayText.length + 1));
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, isPaused, currentIndex, texts]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse text-cyan-400">|</span>
    </span>
  );
}
