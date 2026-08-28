import React from 'react';
import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';
import { sounds } from '../utils/sound';

interface HeaderBarProps {
  currentStep: number;
  recipientName: string;
  isBgmPlaying: boolean;
  onToggleMusic: () => void;
  onEditName?: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  currentStep,
  recipientName,
  isBgmPlaying,
  onToggleMusic,
}) => {
  return (
    <header className="relative z-20 w-full max-w-4xl mx-auto pt-4 px-4 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 select-none">
      {/* Recipient Badge */}
      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full romantic-glass border border-rose-500/30 text-rose-200 text-sm shadow-md">
        <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-heartbeat" />
        <span className="font-serif-romantic italic tracking-wide">
          Pour toi
        </span>
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
      </div>

      {/* Progress Dots */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {[1, 2, 3, 4, 5].map((step) => {
          const isActive = step === currentStep;
          const isDone = step < currentStep;
          return (
            <div
              key={step}
              className={`transition-all duration-500 rounded-full ${
                isActive
                  ? 'w-6 sm:w-8 h-2 bg-gradient-to-r from-rose-500 to-amber-400 shadow-[0_0_10px_rgba(244,63,94,0.8)]'
                  : isDone
                  ? 'w-2 h-2 bg-rose-500/70'
                  : 'w-2 h-2 bg-white/20'
              }`}
            />
          );
        })}
      </div>

      {/* Music / Sound Control */}
      <button
        onClick={() => {
          onToggleMusic();
          sounds.playClickSound();
        }}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
          isBgmPlaying
            ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.3)]'
            : 'bg-black/30 text-neutral-400 border border-white/10 hover:text-rose-300'
        }`}
        title={isBgmPlaying ? 'Couper la musique' : 'Activer la musique romantique'}
      >
        {isBgmPlaying ? (
          <>
            <div className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 h-2 bg-rose-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-0.5 h-3 bg-rose-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-0.5 h-1.5 bg-rose-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <Volume2 className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden sm:inline font-sans">Mélodie romantique</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-sans">Activer la musique</span>
          </>
        )}
      </button>
    </header>
  );
};
