import React, { useState, useRef, useEffect } from 'react';
import { Heart, Sparkles, AlertCircle } from 'lucide-react';
import { sounds } from '../utils/sound';

interface StepAskProps {
  recipientName: string;
  onAccept: () => void;
}

export const StepAsk: React.FC<StepAskProps> = ({ recipientName, onAccept }) => {
  const [dodgeCount, setDodgeCount] = useState<number>(0);
  const [noButtonPos, setNoButtonPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [noMessageIndex, setNoMessageIndex] = useState<number>(0);
  const [hasMoved, setHasMoved] = useState<boolean>(false);
  const [isDodging, setIsDodging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const playfulMessages = [
    'NON 💔',
    'Oups, raté ! 😜',
    'Même pas en rêve ! 🤭',
    'Erreur : Bouton défectueux ✨',
    'Tu ne peux pas dire non ! 💕',
    'Essaie encore pour voir 😏',
    'Erreur 404 : NON introuvable',
    'Mon cœur dit que tu voulais OUI ❤️',
    'Allez, sois mignonne... 🥺',
    'Regarde comme le OUI brille ! ✨',
    'Ce bouton est une illusion 🪄',
    'Impossible de refuser 🥰',
  ];

  // Smart dodging function that keeps the button inside the visible interactive card
  const dodgeButton = () => {
    sounds.playDodgeSound();
    setIsDodging(true);
    setTimeout(() => setIsDodging(false), 300);

    setDodgeCount((prev) => prev + 1);
    setNoMessageIndex((prev) => (prev + 1) % playfulMessages.length);
    setHasMoved(true);

    if (!containerRef.current || !noBtnRef.current) {
      // Fallback relative jumps
      const randX = (Math.random() - 0.5) * 220;
      const randY = (Math.random() - 0.5) * 160;
      setNoButtonPos({ x: randX, y: randY });
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();

    // Range where the button can travel within the container
    // Leave safe margins so it doesn't bleed out of screen or overlap awkwardly
    const isMobile = window.innerWidth < 640;
    const maxX = isMobile ? Math.max(70, Math.floor(containerRect.width / 2 - 75)) : 170;
    const maxY = isMobile ? 80 : 100;

    // Generate randomized coordinates away from center
    const signX = Math.random() > 0.5 ? 1 : -1;
    const signY = Math.random() > 0.5 ? 1 : -1;
    
    // Pick offsets that clearly move it away
    const offsetX = Math.floor(35 + Math.random() * (maxX - 35));
    const offsetY = Math.floor(25 + Math.random() * (maxY - 25));

    const newX = signX * offsetX;
    const newY = signY * offsetY;

    setNoButtonPos({ x: newX, y: newY });
  };

  // Reset position if window resizes
  useEffect(() => {
    const handleResize = () => {
      if (hasMoved) {
        dodgeButton();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [hasMoved]);

  // Scale of YES button grows slightly with dodge attempts
  const yesScale = Math.min(1 + dodgeCount * 0.08, 1.45);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center px-4 py-4 sm:py-8 z-10">
      <div 
        ref={containerRef}
        className="w-full romantic-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl transition-all duration-300"
      >
        {/* Decorative corner glows */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-rose-500/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Cute romantic illustration badge */}
        <div className="relative mx-auto mb-6 w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-rose-500/30 via-pink-400/20 to-amber-300/30 animate-pulse-glow" />
          <img
            src="/images/romantic-ask.png"
            alt="Veux-tu sortir avec moi"
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-full shadow-lg border-2 border-rose-300/40 relative z-10 animate-float"
          />
          <div className="absolute -top-1 -right-1 bg-rose-500 text-white p-1.5 rounded-full shadow-md animate-heartbeat">
            <Heart className="w-4 h-4 fill-white" />
          </div>
        </div>

        {/* Romantic intro header */}
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs sm:text-sm font-medium mb-3 tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>J'ai une question très importante pour toi</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        </div>

        {/* Main Question */}
        <h1 className="font-serif-romantic text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3 leading-tight">
          {recipientName ? (
            <>
              <span className="gold-gradient-text block sm:inline">{recipientName}, </span>
              <br className="sm:hidden" />
              <span>veux-tu sortir avec moi ?</span>
            </>
          ) : (
            <>
              Veux-tu <span className="gold-gradient-text">sortir avec moi</span> ?
            </>
          )}
        </h1>

        <p className="text-rose-200/80 text-sm sm:text-base max-w-md mx-auto mb-8 font-sans font-light">
          Prends ton temps pour réfléchir... même si au fond, nous connaissons déjà tous les deux la réponse idéale. ✨🌹
        </p>

        {/* Escape Attempts Counter */}
        {dodgeCount > 0 && (
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs animate-fade-in shadow-inner">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>
              {dodgeCount === 1
                ? "Tentative d'évasion détectée ! 🏃‍♀️"
                : `${dodgeCount} tentatives d'évasion... Ce bouton est insaisissable ! 💨`}
            </span>
          </div>
        )}

        {/* Buttons Playground Area */}
        <div className="relative min-h-[190px] sm:min-h-[220px] flex items-center justify-center pt-2 select-none">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 w-full">
            
            {/* OUI Button */}
            <button
              onClick={onAccept}
              style={{
                transform: `scale(${yesScale})`,
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className="relative group z-20 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-white shadow-xl cursor-pointer select-none overflow-hidden bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 border border-rose-300/40 hover:brightness-110 hover:shadow-[0_0_35px_rgba(244,63,94,0.8)] active:scale-95"
            >
              {/* Shimmer sweep effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
              
              <div className="flex items-center gap-3 relative z-10 text-base sm:text-lg">
                <Heart className="w-5 h-5 fill-white text-white animate-heartbeat" />
                <span className="tracking-wider uppercase font-semibold">OUI ❤️</span>
              </div>
            </button>

            {/* NON Button with smart dodging */}
            <button
              ref={noBtnRef}
              onMouseEnter={dodgeButton}
              onPointerDown={(e) => {
                e.preventDefault();
                dodgeButton();
              }}
              onTouchStart={(e) => {
                // Prevent touch click from triggering immediately on mobile, dodge away!
                e.preventDefault();
                dodgeButton();
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
              }}
              onClick={(e) => {
                // Safeguard against clicks
                e.preventDefault();
                dodgeButton();
              }}
              style={{
                transform: hasMoved
                  ? `translate3d(${noButtonPos.x}px, ${noButtonPos.y}px, 0)`
                  : 'none',
                transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className={`z-30 px-6 py-3.5 rounded-full text-sm font-semibold transition-colors cursor-pointer select-none border shadow-md active:scale-90 ${
                isDodging ? 'scale-90 opacity-90' : 'scale-100'
              } ${
                dodgeCount > 0
                  ? 'bg-rose-950/85 text-rose-300 border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.4)] ring-1 ring-rose-500/30'
                  : 'bg-neutral-800/80 text-neutral-300 border-white/20 hover:bg-neutral-700/80'
              }`}
            >
              <span className="whitespace-nowrap select-none pointer-events-none">
                {playfulMessages[noMessageIndex]}
              </span>
            </button>

          </div>
        </div>

        {/* Gentle hint footer */}
        <p className="text-xs text-rose-300/60 mt-6 font-light italic">
          Indice : un des deux boutons t'emmènera vers la plus belle des soirées... ✨
        </p>
      </div>
    </div>
  );
};
