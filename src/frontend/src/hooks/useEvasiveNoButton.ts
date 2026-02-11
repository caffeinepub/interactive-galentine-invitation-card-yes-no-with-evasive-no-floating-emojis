import { useRef, useState, useCallback } from 'react';

interface Position {
  x: number | null;
  y: number | null;
}

export function useEvasiveNoButton() {
  const cardRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<Position>({ x: null, y: null });

  const moveButton = useCallback(() => {
    const card = cardRef.current;
    const button = noButtonRef.current;

    if (!card || !button) return;

    const cardRect = card.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    // Calculate available space within the card
    const maxX = cardRect.width - buttonRect.width - 20; // 20px padding
    const maxY = cardRect.height - buttonRect.height - 20;

    // Generate random position within bounds
    const newX = Math.max(10, Math.random() * maxX);
    const newY = Math.max(10, Math.random() * maxY);

    setPosition({ x: newX, y: newY });
  }, []);

  const handleMouseEnter = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    moveButton();
  }, [moveButton]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    moveButton();
  }, [moveButton]);

  return {
    cardRef,
    noButtonRef,
    handleMouseEnter,
    handleTouchStart,
    position,
  };
}
