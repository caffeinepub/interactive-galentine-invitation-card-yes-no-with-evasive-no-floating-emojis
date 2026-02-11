import { useEffect, useRef } from 'react';

const EMOJIS = ['🌷', '💗', '✨'];
const SPAWN_INTERVAL = 500; // ms
const EMOJI_LIFETIME = 8000; // ms

export default function FloatingEmojiLayer() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const spawnEmoji = () => {
      const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      const span = document.createElement('span');
      span.textContent = emoji;
      span.className = 'floating-emoji';
      
      // Random horizontal position
      span.style.left = `${Math.random() * 100}vw`;
      
      // Random animation duration between 4-8 seconds
      const duration = 4 + Math.random() * 4;
      span.style.animationDuration = `${duration}s`;
      
      container.appendChild(span);

      // Remove after lifetime to prevent DOM buildup
      setTimeout(() => {
        if (span.parentNode === container) {
          container.removeChild(span);
        }
      }, EMOJI_LIFETIME);
    };

    // Start spawning emojis
    const intervalId = setInterval(spawnEmoji, SPAWN_INTERVAL);

    // Cleanup
    return () => {
      clearInterval(intervalId);
      // Clear all emojis
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return <div ref={containerRef} className="floating-emoji-container" />;
}
