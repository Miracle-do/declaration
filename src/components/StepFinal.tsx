import React, { useEffect, useState } from 'react';
import { Sparkles, Calendar, Clock, MapPin, Heart, Share2, Copy, Check, MessageCircle, RotateCcw, ExternalLink } from 'lucide-react';
import { triggerCelebrationConfetti } from '../utils/confetti';
import { ActivityOption } from './StepActivity';
import { sounds } from '../utils/sound';
import { getWhatsAppUrl, getSmsUrl, DISPLAY_PHONE, cleanPhoneNumber } from '../utils/whatsapp';

interface StepFinalProps {
  recipientName: string;
  selectedDate: string;
  selectedTime: string;
  fullDate?: Date;
  selectedActivity: ActivityOption;
  specialNote?: string;
  whatsAppPhone?: string;
  onReset: () => void;
}

export const StepFinal: React.FC<StepFinalProps> = ({
  recipientName,
  selectedDate,
  selectedTime,
  fullDate,
  selectedActivity,
  specialNote,
  whatsAppPhone = '2250190821282',
  onReset,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<string>('');

  useEffect(() => {
    triggerCelebrationConfetti();
  }, []);

  // Compute countdown timer
  useEffect(() => {
    if (!fullDate) return;

    const [hours, minutes] = selectedTime.split(':').map(Number);
    const targetDate = new Date(fullDate);
    targetDate.setHours(hours || 19, minutes || 30, 0, 0);

    const updateTimer = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setCountdown("C'est aujourd'hui ! Prépare-toi ✨");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      if (days > 0) {
        setCountdown(`${days}j ${hrs}h ${mins}m ${secs}s`);
      } else {
        setCountdown(`${hrs}h ${mins}m ${secs}s`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [fullDate, selectedTime]);

  const invitationText = `✨ C'est officiel ! J'ai dit OUI ❤️\n📅 Rendez-vous : ${selectedDate} à ${selectedTime}\n🌹 Programme : ${selectedActivity.title} (${selectedActivity.tagline})\n🚗 "Je suis content que tu n'aies pas dit non, sois prête pour ${selectedTime}, je passerai te prendre !" ✨`;

  const handleCopy = () => {
    navigator.clipboard.writeText(invitationText);
    sounds.playClickSound();
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleWhatsApp = () => {
    sounds.playCelebrationChime();
    const url = getWhatsAppUrl(whatsAppPhone, {
      recipientName,
      selectedDate,
      selectedTime,
      activityTitle: selectedActivity.title,
      activityTagline: selectedActivity.tagline,
      specialNote,
    });
    window.open(url, '_blank');
  };

  const handleSms = () => {
    sounds.playClickSound();
    const url = getSmsUrl(whatsAppPhone, {
      recipientName,
      selectedDate,
      selectedTime,
      activityTitle: selectedActivity.title,
    });
    window.open(url, '_blank');
  };

  const handleAddToCalendar = () => {
    sounds.playClickSound();
    const now = new Date();
    const [h, m] = selectedTime.split(':').map(Number);
    const startDate = fullDate ? new Date(fullDate) : new Date(now.getTime() + 24 * 60 * 60 * 1000);
    startDate.setHours(h || 19, m || 30, 0, 0);
    
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + 3);

    const formatGoogleDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, '');

    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      'Notre Rendez-vous Romantique ❤️'
    )}&dates=${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}&details=${encodeURIComponent(
      `Programme : ${selectedActivity.title} - ${selectedActivity.tagline}. Je passe te prendre à ${selectedTime} ! 🌹`
    )}&location=${encodeURIComponent(selectedActivity.title)}`;

    window.open(url, '_blank');
  };

  const formattedDisplayPhone = cleanPhoneNumber(whatsAppPhone) === '2250190821282' 
    ? DISPLAY_PHONE 
    : whatsAppPhone;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center px-4 py-4 sm:py-8 z-10">
      
      {/* Top Banner Celebration Card */}
      <div className="w-full romantic-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl animate-fade-in border border-rose-400/30 mb-6">
        {/* Glow ambient background accents */}
        <div className="absolute -top-16 -right-16 w-52 h-52 bg-rose-500/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-52 h-52 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />

        {/* Romantic Celebration Photo Banner */}
        <div className="relative w-full h-44 sm:h-56 rounded-2xl overflow-hidden mb-6 border border-rose-400/40 shadow-xl group">
          <img
            src="/images/romantic-celebration.png"
            alt="Ambiance romantique et glamour"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b0713] via-transparent to-black/20" />
          
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-serif-romantic flex items-center gap-1.5 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>Soirée d'exception garantie ✨</span>
          </div>

          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-rose-950/70 backdrop-blur-md border border-rose-400/40 text-rose-200 text-xs font-medium flex items-center gap-1.5 shadow-lg">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-heartbeat" />
            <span>Tout est prévu pour toi</span>
          </div>
        </div>

        {/* Celebration Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-500/20 border border-rose-300/40 text-rose-200 text-xs sm:text-sm font-medium mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
          <span className="tracking-wide">Rendez-vous officiellement confirmé</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
        </div>

        {/* The Exact Core Message Requested by User */}
        <h1 className="font-serif-romantic text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
          Je suis tellement content que tu n'aies pas dit <span className="text-rose-400 line-through decoration-white/70">non</span>{' '}
          <span className="inline-block animate-heartbeat text-rose-500">❤️</span>
        </h1>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-rose-950/70 via-pink-950/60 to-amber-950/40 border border-rose-400/40 shadow-inner mb-6">
          <p className="text-rose-100 text-lg sm:text-2xl font-serif-romantic font-semibold tracking-wide leading-snug">
            « Sois prête pour <span className="gold-gradient-text font-bold underline underline-offset-4 decoration-amber-400">{selectedTime}</span>,{' '}
            je passerai te prendre. 🌹✨ »
          </p>
          <p className="text-xs sm:text-sm text-rose-200/80 mt-2 font-sans font-light">
            Mets ta plus jolie tenue (même si tu es toujours ravissante), je m'occupe de tout le reste.
          </p>
        </div>

        {/* BIG PULSING WHATSAPP DISPATCH CARD TO 0190821282 */}
        <div className="w-full rounded-2xl p-4 sm:p-5 mb-8 bg-gradient-to-br from-emerald-950/90 via-[#072517] to-emerald-950/80 border-2 border-emerald-400/70 shadow-[0_0_35px_rgba(16,185,129,0.35)] relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-lg shrink-0 border border-emerald-300/40">
                <MessageCircle className="w-7 h-7 fill-white text-emerald-700 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-900/60 px-2 py-0.5 rounded-full border border-emerald-400/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    WhatsApp Destinataire
                  </span>
                </div>
                <div className="text-white font-serif-romantic font-bold text-lg sm:text-xl mt-0.5">
                  {formattedDisplayPhone}
                </div>
                <div className="text-xs text-emerald-200/80 font-light">
                  Envoie-moi le message pour me prévenir que c'est validé ! 🥰
                </div>
              </div>
            </div>

            <button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-400 hover:to-green-400 text-white font-bold text-sm sm:text-base shadow-[0_0_25px_rgba(16,185,129,0.6)] transition-all transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2.5 shrink-0 border border-emerald-200/50"
            >
              <MessageCircle className="w-5 h-5 fill-white text-emerald-800" />
              <span>Envoyer sur WhatsApp 💌</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </button>
          </div>
        </div>

        {/* Countdown to the Date */}
        {countdown && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium mb-8 shadow-sm">
            <Clock className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Compte à rebours : <strong className="text-white font-mono">{countdown}</strong></span>
          </div>
        )}

        {/* The Luxury Golden VIP Invitation Pass */}
        <div className="w-full rounded-2xl p-5 sm:p-6 text-left relative overflow-hidden bg-gradient-to-br from-[#230d17] via-[#1a0812] to-[#12040c] border-2 border-amber-400/40 shadow-[0_10px_35px_rgba(0,0,0,0.6)]">
          {/* Top Gold Shimmer Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-rose-400 to-amber-300" />
          
          <div className="flex items-center justify-between pb-4 border-b border-rose-500/20 mb-4">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
              <span className="font-serif-romantic font-bold text-base sm:text-lg text-white tracking-wider">
                INVITATION OFFICIELLE
              </span>
            </div>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 font-semibold tracking-wider uppercase">
              CONFIRMÉ ✓
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm mb-4">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] text-rose-300/70 uppercase tracking-wider font-semibold">Date prévue</div>
                <div className="text-white font-serif-romantic font-bold capitalize text-sm sm:text-base">
                  {selectedDate}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] text-rose-300/70 uppercase tracking-wider font-semibold">Heure de rendez-vous</div>
                <div className="text-white font-serif-romantic font-bold text-sm sm:text-base">
                  {selectedTime} précise
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] text-rose-300/70 uppercase tracking-wider font-semibold">Programme</div>
                <div className="text-white font-semibold">
                  {selectedActivity.title}
                </div>
                <div className="text-[11px] text-rose-200/70 font-light line-clamp-1">
                  {selectedActivity.tagline}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Heart className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] text-rose-300/70 uppercase tracking-wider font-semibold">Pour qui ?</div>
                <div className="text-white font-serif-romantic font-bold text-sm sm:text-base">
                  {recipientName ? recipientName : 'La plus charmante'} ❤️
                </div>
              </div>
            </div>
          </div>

          {specialNote && (
            <div className="p-3 rounded-xl bg-black/40 border border-rose-500/20 text-xs text-rose-200/90 mb-2">
              <span className="text-amber-300 font-semibold">Note spéciale : </span>
              « {specialNote} »
            </div>
          )}

          <div className="pt-3 border-t border-rose-500/20 flex items-center justify-between text-[11px] text-rose-300/60 font-light italic">
            <span>Pass VIP • Créé spécialement pour toi</span>
            <span>Numéro : {formattedDisplayPhone}</span>
          </div>
        </div>

        {/* Action Buttons Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {/* Add to Google Calendar */}
          <button
            onClick={handleAddToCalendar}
            className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white font-semibold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Ajouter à mon calendrier</span>
          </button>

          {/* Send SMS */}
          <button
            onClick={handleSms}
            className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-sky-700/80 hover:bg-sky-600 text-white font-semibold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>M'envoyer par SMS ({formattedDisplayPhone})</span>
          </button>

          {/* Copy details */}
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-neutral-800/90 hover:bg-neutral-700 text-rose-200 font-semibold text-xs sm:text-sm shadow-md transition-all cursor-pointer border border-white/10 sm:col-span-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300">Copié dans le presse-papier !</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-rose-300" />
                <span>Copier les détails de l'invitation</span>
              </>
            )}
          </button>
        </div>

        {/* Change Mind / Edit choices button */}
        <button
          onClick={() => {
            sounds.playClickSound();
            onReset();
          }}
          className="mt-6 inline-flex items-center gap-2 text-xs text-rose-300/70 hover:text-rose-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Modifier l'heure ou l'activité</span>
        </button>

      </div>
    </div>
  );
};
