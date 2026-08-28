import React, { useEffect } from 'react';
import { Sparkles, HeartHandshake, CheckCircle2, Flame } from 'lucide-react';
import { triggerProposalConfetti } from '../utils/confetti';
import { sounds } from '../utils/sound';

interface StepShockProps {
  recipientName: string;
  onConfirmYes: () => void;
}

export const StepShock: React.FC<StepShockProps> = ({ recipientName, onConfirmYes }) => {
  // Fire celebration confetti when this page mounts
  useEffect(() => {
    triggerProposalConfetti();
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center px-4 py-4 sm:py-8 z-10">
      <div className="w-full romantic-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl animate-fade-in border border-rose-400/30">
        {/* Shimmering background highlights */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-rose-500/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-0 w-52 h-52 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />

        {/* Emotion / Crying Happy Sticker */}
        <div className="relative mx-auto mb-6 w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
          {/* Animated halo / glowing aura */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500/40 via-rose-400/30 to-amber-300/40 animate-pulse-glow" />
          
          <img
            src="/images/crying-happy-sticker.png"
            alt="Sticker ému aux larmes"
            className="w-32 h-32 sm:w-40 sm:h-40 object-contain rounded-3xl drop-shadow-[0_10px_25px_rgba(244,63,94,0.5)] relative z-10 animate-float"
          />

          {/* Floating emotional badge */}
          <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white text-xs px-3 py-1 rounded-full shadow-lg border border-white/20 flex items-center gap-1 font-medium z-20">
            <span>Ému aux larmes 🥹</span>
          </div>
        </div>

        {/* Heart Rate / Stress humorous bar */}
        <div className="max-w-xs mx-auto mb-6 bg-black/40 border border-rose-500/30 rounded-2xl p-3 text-xs text-rose-200">
          <div className="flex items-center justify-between mb-1.5 font-medium">
            <span className="flex items-center gap-1.5 text-rose-300">
              <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
              Niveau de stress
            </span>
            <span className="text-amber-300 font-bold">100% ➡️ 0% 😮‍💨</span>
          </div>
          <div className="w-full bg-rose-950/60 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-rose-500 to-amber-400 h-2 rounded-full w-full transition-all duration-1000" />
          </div>
          <p className="mt-1.5 text-[11px] text-rose-300/70 italic">
            Rythme cardiaque en cours de stabilisation... 💓
          </p>
        </div>

        {/* Shock & Relief Message */}
        <h2 className="font-serif-romantic text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3 leading-snug">
          Attends, t'as vraiment dit{' '}
          <span className="gold-gradient-text">OUI</span> ?!
        </h2>

        <p className="text-rose-100/90 text-sm sm:text-base max-w-md mx-auto mb-2 font-sans font-light leading-relaxed">
          {recipientName ? `${recipientName}, ` : ''}J'étais tellement stressé ! 🥺🥹
        </p>

        <p className="text-rose-200/75 text-xs sm:text-sm max-w-md mx-auto mb-8 font-sans font-light leading-relaxed">
          J'avais les mains qui tremblaient et mon cœur qui battait à 200 à l'heure en attendant que tu cliques... Je te promets que tu ne vas pas le regretter !
        </p>

        {/* The required confirmation button: "oui j'ai vraiment dit oui" */}
        <button
          onClick={() => {
            sounds.playHeartChime();
            onConfirmYes();
          }}
          className="group relative z-10 w-full sm:w-auto px-8 py-4 rounded-full font-bold text-white shadow-2xl cursor-pointer select-none overflow-hidden bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 border border-rose-300/50 hover:brightness-110 hover:shadow-[0_0_35px_rgba(244,63,94,0.7)] active:scale-95 transition-all duration-300"
        >
          {/* Shimmer beam */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

          <div className="flex items-center justify-center gap-3 text-base sm:text-lg">
            <CheckCircle2 className="w-5 h-5 text-amber-300" />
            <span>Oui, j'ai vraiment dit oui 🥰</span>
            <Sparkles className="w-5 h-5 text-amber-200 animate-pulse" />
          </div>
        </button>

        {/* Cute guarantee caption */}
        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-rose-300/70">
          <HeartHandshake className="w-4 h-4 text-rose-400" />
          <span>Promesse solennelle : un date exceptionnel t'attend</span>
        </div>
      </div>
    </div>
  );
};
