import React, { useState, useMemo } from 'react';
import { Calendar as CalendarIcon, Clock, Sparkles, ArrowRight, Heart } from 'lucide-react';
import { sounds } from '../utils/sound';

interface StepDateTimeProps {
  initialDate?: string;
  initialTime?: string;
  onNext: (data: { dateString: string; timeString: string; fullDate: Date }) => void;
  onBack?: () => void;
}

export const StepDateTime: React.FC<StepDateTimeProps> = ({
  initialTime,
  onNext,
}) => {
  // Generate the next 10 days starting tomorrow (or today if evening)
  const upcomingDays = useMemo(() => {
    const days: Array<{
      date: Date;
      formattedKey: string;
      weekday: string;
      dayNumber: number;
      monthName: string;
      tag?: string;
    }> = [];

    const start = new Date();
    // If today is late, start from tomorrow, or offer today too
    for (let i = 0; i < 10; i++) {
      const d = new Date();
      d.setDate(start.getDate() + i);
      
      const weekday = d.toLocaleDateString('fr-FR', { weekday: 'long' });
      const monthName = d.toLocaleDateString('fr-FR', { month: 'short' });
      const dayNumber = d.getDate();

      let tag: string | undefined = undefined;
      if (i === 0) tag = "Aujourd'hui ✨";
      else if (i === 1) tag = 'Demain 🌙';
      else if (d.getDay() === 5) tag = 'Vendredi soir 🥂';
      else if (d.getDay() === 6) tag = 'Samedi romantique 🌹';
      else if (d.getDay() === 0) tag = 'Dimanche doux ☀️';

      days.push({
        date: d,
        formattedKey: d.toISOString().split('T')[0],
        weekday: weekday.charAt(0).toUpperCase() + weekday.slice(1),
        dayNumber,
        monthName,
        tag,
      });
    }
    return days;
  }, []);

  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() => {
    // Default to upcoming weekend or tomorrow
    const friIndex = upcomingDays.findIndex((d) => d.date.getDay() === 5 || d.date.getDay() === 6);
    return friIndex !== -1 ? friIndex : 1;
  });

  const [selectedTime, setSelectedTime] = useState<string>(initialTime || '19:30');
  const [customDateValue, setCustomDateValue] = useState<string>('');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  const timePresets = [
    { time: '17:30', label: 'Golden Hour', icon: '🌅' },
    { time: '19:00', label: 'Début de soirée', icon: '✨' },
    { time: '19:30', label: 'Heure parfaite', icon: '🕯️' },
    { time: '20:00', label: 'Dîner glamour', icon: '🍷' },
    { time: '20:30', label: 'Nuit étoilée', icon: '🌙' },
    { time: '15:00', label: 'Après-midi doux', icon: '☕' },
  ];

  // Selected date text formatting
  const currentFormattedDate = useMemo(() => {
    if (isCustomMode && customDateValue) {
      const d = new Date(customDateValue + 'T12:00:00');
      return d.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      });
    }
    const day = upcomingDays[selectedDayIndex];
    return `${day.weekday} ${day.dayNumber} ${day.date.toLocaleDateString('fr-FR', { month: 'long' })}`;
  }, [isCustomMode, customDateValue, selectedDayIndex, upcomingDays]);

  const handleDaySelect = (index: number) => {
    sounds.playClickSound();
    setIsCustomMode(false);
    setSelectedDayIndex(index);
  };

  const handleTimeSelect = (t: string) => {
    sounds.playClickSound();
    setSelectedTime(t);
  };

  const handleSubmit = () => {
    sounds.playClickSound();
    let finalDate: Date;
    if (isCustomMode && customDateValue) {
      finalDate = new Date(customDateValue + 'T12:00:00');
    } else {
      finalDate = upcomingDays[selectedDayIndex].date;
    }

    onNext({
      dateString: currentFormattedDate,
      timeString: selectedTime,
      fullDate: finalDate,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center px-4 py-4 sm:py-8 z-10">
      <div className="w-full romantic-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl animate-fade-in border border-rose-400/30">
        
        {/* Glow ambient background accents */}
        <div className="absolute top-0 right-1/4 w-52 h-52 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-52 h-52 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Section Tag */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="px-4 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs sm:text-sm font-medium flex items-center gap-1.5">
            <CalendarIcon className="w-3.5 h-3.5 text-amber-300" />
            <span>Étape 1 sur 2 : Le rendez-vous</span>
          </div>
        </div>

        {/* Header */}
        <h2 className="font-serif-romantic text-2xl sm:text-4xl font-bold text-center text-white mb-2 leading-tight">
          Dis-moi quand tu es <span className="gold-gradient-text">libre</span> ✨
        </h2>
        <p className="text-rose-200/80 text-xs sm:text-sm text-center max-w-md mx-auto mb-8 font-light">
          Choisis le jour qui t'arrange le plus ainsi que l'heure à laquelle tu souhaites que je passe te prendre.
        </p>

        {/* 1. Date Selection Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-sm font-semibold text-rose-100 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-rose-400" />
              1. Choisis le jour
            </span>
            <button
              onClick={() => {
                sounds.playClickSound();
                setIsCustomMode(!isCustomMode);
              }}
              className="text-xs text-amber-300 hover:text-amber-200 underline font-medium cursor-pointer"
            >
              {isCustomMode ? 'Voir les prochains jours' : 'Autre date...'}
            </button>
          </div>

          {isCustomMode ? (
            <div className="bg-black/30 border border-rose-500/30 rounded-2xl p-4 flex flex-col items-center">
              <label className="text-xs text-rose-300/80 mb-2">Sélectionne une date dans le calendrier :</label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={customDateValue}
                onChange={(e) => setCustomDateValue(e.target.value)}
                className="bg-rose-950/70 border border-rose-400/40 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-400 cursor-pointer shadow-inner"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {upcomingDays.slice(0, 10).map((day, idx) => {
                const isSelected = selectedDayIndex === idx && !isCustomMode;
                return (
                  <button
                    key={day.formattedKey}
                    type="button"
                    onClick={() => handleDaySelect(idx)}
                    className={`relative p-3 rounded-2xl text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center border ${
                      isSelected
                        ? 'bg-gradient-to-b from-rose-600/90 to-pink-700/90 text-white border-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.5)] scale-[1.03] z-10'
                        : 'bg-black/35 text-rose-200/90 border-white/10 hover:border-rose-400/40 hover:bg-rose-950/30'
                    }`}
                  >
                    {day.tag && (
                      <span
                        className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full mb-1 leading-tight line-clamp-1 ${
                          isSelected
                            ? 'bg-white/25 text-white'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {day.tag}
                      </span>
                    )}
                    <span className="text-xs uppercase tracking-wider font-medium opacity-90">
                      {day.weekday.slice(0, 3)}.
                    </span>
                    <span className="text-xl font-bold my-0.5 font-serif-romantic">
                      {day.dayNumber}
                    </span>
                    <span className="text-[10px] opacity-75 font-light">
                      {day.monthName}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. Time Selection Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-sm font-semibold text-rose-100 flex items-center gap-2">
              <Clock className="w-4 h-4 text-rose-400" />
              2. Choisis l'heure
            </span>
            <span className="text-xs text-rose-300/80 font-light">
              Heure sélectionnée : <span className="text-amber-300 font-semibold">{selectedTime}</span>
            </span>
          </div>

          {/* Preset Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
            {timePresets.map((slot) => {
              const isSelected = selectedTime === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  onClick={() => handleTimeSelect(slot.time)}
                  className={`p-3 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between text-left ${
                    isSelected
                      ? 'bg-gradient-to-r from-rose-600/90 to-pink-600/90 text-white border-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.4)] scale-[1.02]'
                      : 'bg-black/35 text-rose-200 border-white/10 hover:border-rose-400/40 hover:bg-rose-950/30'
                  }`}
                >
                  <div>
                    <div className="text-base font-bold font-sans tracking-wide">
                      {slot.time}
                    </div>
                    <div className="text-[11px] opacity-80 font-light">
                      {slot.label}
                    </div>
                  </div>
                  <span className="text-xl">{slot.icon}</span>
                </button>
              );
            })}
          </div>

          {/* Custom Time Selector */}
          <div className="bg-black/30 border border-white/10 rounded-2xl p-3 flex items-center justify-between text-xs">
            <span className="text-rose-200/80">Ou choisis une heure précise :</span>
            <input
              type="time"
              value={selectedTime}
              onChange={(e) => {
                setSelectedTime(e.target.value);
                sounds.playClickSound();
              }}
              className="bg-rose-950/80 border border-rose-400/40 text-white text-sm font-semibold rounded-lg px-3 py-1 focus:outline-none focus:border-rose-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Live Recap Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/60 via-purple-950/50 to-pink-950/60 border border-rose-500/30 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-rose-400 fill-rose-400/30" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-rose-300/80">Rendez-vous programmé</div>
              <div className="text-sm sm:text-base font-semibold text-white font-serif-romantic capitalize">
                {currentFormattedDate} à {selectedTime}
              </div>
            </div>
          </div>
          <Sparkles className="w-5 h-5 text-amber-300 animate-pulse shrink-0" />
        </div>

        {/* Continue Button */}
        <button
          type="button"
          onClick={handleSubmit}
          className="group relative z-10 w-full py-4 rounded-full font-bold text-white shadow-2xl cursor-pointer select-none overflow-hidden bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 border border-rose-300/50 hover:brightness-110 hover:shadow-[0_0_35px_rgba(244,63,94,0.7)] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 text-base sm:text-lg"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          <span>Continuer vers le choix de l'activité</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

      </div>
    </div>
  );
};
