import React, { useState } from 'react';
import { Utensils, Waves, Footprints, Home, Sparkles, CheckCircle2, HeartHandshake } from 'lucide-react';
import { sounds } from '../utils/sound';

export interface ActivityOption {
  id: string;
  title: string;
  shortName: string;
  tagline: string;
  badge: string;
  description: string;
  imageUrl: string;
  icon: React.ReactNode;
}

interface StepActivityProps {
  onSelectActivity: (activity: ActivityOption, specialNote?: string) => void;
  selectedDate: string;
  selectedTime: string;
}

export const StepActivity: React.FC<StepActivityProps> = ({
  onSelectActivity,
  selectedDate,
  selectedTime,
}) => {
  const activities: ActivityOption[] = [
    {
      id: 'resto',
      title: 'Aller au restaurant',
      shortName: 'Au restaurant',
      tagline: 'Dîner aux chandelles, bonne nourriture et regards complices',
      badge: 'Élégant & Gourmand 🍷',
      description: 'Une belle table réservée dans un cadre tamisé, des plats savoureux et une atmosphère romantique.',
      imageUrl: 'https://images.pexels.com/photos/36029879/pexels-photo-36029879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      icon: <Utensils className="w-5 h-5 text-amber-300" />,
    },
    {
      id: 'plage',
      title: 'Aller à la plage',
      shortName: 'À la plage',
      tagline: 'Coucher de soleil doré, brise marine et pieds dans le sable',
      badge: 'Magique & Poétique 🌅',
      description: 'Regarder le soleil embrasser la mer, le son doux des vagues et un instant suspendu dans le temps.',
      imageUrl: 'https://images.pexels.com/photos/29564805/pexels-photo-29564805.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      icon: <Waves className="w-5 h-5 text-sky-300" />,
    },
    {
      id: 'balade',
      title: 'Se balader',
      shortName: 'Une balade romantique',
      tagline: 'Balade romantique main dans la main sous les étoiles',
      badge: 'Doux & Complice ✨',
      description: 'Marcher ensemble le long des plus jolies lumières, discussions sans fin et rires partagés.',
      imageUrl: 'https://images.pexels.com/photos/35082977/pexels-photo-35082977.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      icon: <Footprints className="w-5 h-5 text-emerald-300" />,
    },
    {
      id: 'chez-elle',
      title: 'Venir chez toi',
      shortName: 'Chez toi (cocooning)',
      tagline: 'Soirée cocooning chez toi, je m’occupe de tout !',
      badge: 'Chaleureux & Douillet 🛋️',
      description: 'Je passe chez toi avec douceurs et boissons réconfortantes. Tu n’as qu’à te détendre dans tes plaids.',
      imageUrl: 'https://images.pexels.com/photos/3457292/pexels-photo-3457292.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      icon: <Home className="w-5 h-5 text-rose-300" />,
    },
    {
      id: 'chez-moi',
      title: 'Tu viens chez moi',
      shortName: 'Chez moi (dîner fait maison)',
      tagline: 'Accueil de reine et dîner préparé maison avec amour',
      badge: 'Attentionné & Savoureux 🍝',
      description: 'Je passe derrière les fourneaux pour te cuisiner un plat avec amour, bougies et ambiance personnalisée.',
      imageUrl: 'https://images.pexels.com/photos/8902860/pexels-photo-8902860.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      icon: <Utensils className="w-5 h-5 text-pink-300" />,
    },
  ];

  const [selectedId, setSelectedId] = useState<string>('resto');
  const [specialWish, setSpecialWish] = useState<string>('');

  const selectedActivity = activities.find((a) => a.id === selectedId) || activities[0];

  const handleSelect = (id: string) => {
    sounds.playClickSound();
    setSelectedId(id);
  };

  const handleConfirm = () => {
    sounds.playCelebrationChime();
    onSelectActivity(selectedActivity, specialWish.trim());
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center px-4 py-4 sm:py-8 z-10">
      <div className="w-full romantic-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl animate-fade-in border border-rose-400/30">
        
        {/* Glow ambient background accents */}
        <div className="absolute top-0 right-10 w-60 h-60 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-60 h-60 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Step Indicator Tag */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="px-4 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs sm:text-sm font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Étape 2 sur 2 : Le programme parfait</span>
          </div>
        </div>

        {/* Header */}
        <h2 className="font-serif-romantic text-2xl sm:text-4xl font-bold text-center text-white mb-2 leading-tight">
          Qu'est-ce qui te ferait le plus <span className="gold-gradient-text">plaisir</span> ? 🌹
        </h2>
        <p className="text-rose-200/80 text-xs sm:text-sm text-center max-w-md mx-auto mb-6 font-light">
          C'est ton moment, c'est toi qui décides de l'ambiance pour notre date du{' '}
          <span className="text-white font-medium capitalize">{selectedDate} à {selectedTime}</span>.
        </p>

        {/* 5 Activities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {activities.map((activity) => {
            const isSelected = activity.id === selectedId;
            return (
              <div
                key={activity.id}
                onClick={() => handleSelect(activity.id)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 ${
                  isSelected
                    ? 'border-rose-400 bg-rose-950/60 shadow-[0_0_25px_rgba(244,63,94,0.45)] ring-2 ring-rose-500/50 scale-[1.01]'
                    : 'border-white/10 bg-black/40 hover:border-rose-400/40 hover:bg-black/60'
                }`}
              >
                {/* Photo Header */}
                <div className="relative h-32 w-full overflow-hidden">
                  <img
                    src={activity.imageUrl}
                    alt={activity.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#15050e] via-transparent to-black/30" />
                  
                  {/* Badge */}
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white flex items-center gap-1.5 shadow-md">
                    {activity.icon}
                    <span>{activity.badge}</span>
                  </div>

                  {/* Selected Tick Indicator */}
                  {isSelected && (
                    <div className="absolute top-2.5 right-2.5 bg-rose-600 text-white rounded-full p-1 shadow-lg border border-white/40 animate-pulse">
                      <CheckCircle2 className="w-4 h-4 fill-rose-600 text-white" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-3.5 text-left">
                  <h3 className="text-base font-bold text-white font-serif-romantic mb-0.5">
                    {activity.title}
                  </h3>
                  <p className="text-xs text-rose-300 font-medium mb-1 line-clamp-1">
                    {activity.tagline}
                  </p>
                  <p className="text-[11px] text-neutral-300/80 font-light leading-relaxed line-clamp-2">
                    {activity.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Custom Note / Sweet Request */}
        <div className="mb-6 bg-black/30 border border-white/10 rounded-2xl p-4 text-left">
          <label className="block text-xs font-semibold text-rose-200 mb-1.5 flex items-center gap-1.5">
            <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
            <span>Un petit détail particulier ? (optionnel)</span>
          </label>
          <input
            type="text"
            value={specialWish}
            onChange={(e) => setSpecialWish(e.target.value)}
            placeholder="Ex: Ta friandise préférée, une chanson que tu aimes, un plat que tu adores..."
            className="w-full bg-rose-950/40 border border-rose-400/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-rose-300/40 focus:outline-none focus:border-rose-400"
          />
        </div>

        {/* Validation Button */}
        <button
          type="button"
          onClick={handleConfirm}
          className="group relative z-10 w-full py-4 rounded-full font-bold text-white shadow-2xl cursor-pointer select-none overflow-hidden bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 border border-rose-300/50 hover:brightness-110 hover:shadow-[0_0_35px_rgba(244,63,94,0.7)] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 text-base sm:text-lg"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          <span>Valider notre rendez-vous 💖</span>
          <Sparkles className="w-5 h-5 text-amber-200 animate-pulse" />
        </button>

      </div>
    </div>
  );
};
