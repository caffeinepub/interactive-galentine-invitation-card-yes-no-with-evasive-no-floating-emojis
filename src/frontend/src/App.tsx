import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import FloatingEmojiLayer from '@/components/FloatingEmojiLayer';
import { useEvasiveNoButton } from '@/hooks/useEvasiveNoButton';

export default function App() {
  const [showSuccess, setShowSuccess] = useState(false);
  const { cardRef, noButtonRef, handleMouseEnter, handleTouchStart, position } = useEvasiveNoButton();

  const handleYesClick = () => {
    setShowSuccess(true);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-galentine-pink flex items-center justify-center p-4">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/galentine-pattern.dim_1600x900.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Floating emoji layer */}
      <FloatingEmojiLayer />

      {/* Main card */}
      <div className="relative z-10 w-full max-w-md">
        {!showSuccess ? (
          <Card 
            ref={cardRef}
            className="relative bg-white shadow-galentine border-0 overflow-visible"
          >
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-3xl font-bold text-galentine-primary mb-4">
                Will you be my Galentine? 🌷💗✨
              </CardTitle>
            </CardHeader>

            <CardContent className="pb-8">
              <div className="relative h-16 flex items-center justify-center gap-4">
                {/* Yes button - stationary */}
                <Button
                  onClick={handleYesClick}
                  className="bg-gradient-to-br from-galentine-primary to-galentine-secondary text-white shadow-galentine-button hover:shadow-galentine-button-hover hover:scale-105 transition-all duration-200 px-6 py-3 text-base font-semibold rounded-full"
                >
                  Yes 🌷💗✨
                </Button>

                {/* No button - evasive */}
                <Button
                  ref={noButtonRef}
                  onMouseEnter={handleMouseEnter}
                  onTouchStart={handleTouchStart}
                  variant="secondary"
                  className="absolute bg-galentine-gray text-white hover:bg-galentine-gray rounded-full px-6 py-3 text-base font-semibold transition-none"
                  style={{
                    left: position.x !== null ? `${position.x}px` : 'auto',
                    top: position.y !== null ? `${position.y}px` : 'auto',
                    right: position.x === null ? '0' : 'auto',
                  }}
                >
                  No 😤
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-white shadow-galentine border-0 animate-in fade-in zoom-in duration-500">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-3xl font-bold text-galentine-primary mb-4">
                Yayyyy 🌷💗✨
              </CardTitle>
            </CardHeader>

            <CardContent className="text-center pb-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                You're officially stuck with me forever.
                <br />
                <span className="text-galentine-primary font-semibold">ilysm✨</span>
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-galentine-primary/70 z-20">
        <p>
          Built with 💗 using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'galentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-galentine-primary transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
