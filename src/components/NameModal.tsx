import React, { useState } from 'react';
import { Heart, Sparkles, X, Phone } from 'lucide-react';
import { sounds } from '../utils/sound';

interface NameModalProps {
  isOpen: boolean;
  currentName: string;
  currentPhone: string;
  onSave: (name: string, phone: string) => void;
  onClose: () => void;
}

export const NameModal: React.FC<NameModalProps> = ({
  isOpen,
  currentName,
  currentPhone,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(currentName);
  const [phone, setPhone] = useState(currentPhone);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playClickSound();
    onSave(name.trim(), phone.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm romantic-glass-card rounded-2xl p-6 border border-rose-400/40 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-rose-300/70 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-2 text-rose-400">
          <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
          <h3 className="text-base font-bold text-white font-serif-romantic">
            Personnalisation
          </h3>
        </div>

        <p className="text-xs text-rose-200/80 mb-4 font-light">
          Renseigne son prénom et le numéro WhatsApp où tu recevras sa réponse.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-rose-200 mb-1">
              Prénom de ta dulcinée
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Emma, Chloé, Sarah..."
              maxLength={30}
              autoFocus
              className="w-full bg-rose-950/60 border border-rose-400/40 rounded-xl px-3.5 py-2 text-sm text-white placeholder-rose-300/40 focus:outline-none focus:border-rose-400"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-rose-200 mb-1 flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>Ton numéro WhatsApp de réception</span>
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0190821282"
              className="w-full bg-rose-950/60 border border-emerald-500/40 rounded-xl px-3.5 py-2 text-sm font-mono text-emerald-200 placeholder-emerald-300/30 focus:outline-none focus:border-emerald-400"
            />
            <p className="text-[10px] text-emerald-300/70 mt-1 font-light">
              Par défaut : 0190821282 
            </p>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white transition-colors cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:brightness-110 text-xs font-semibold text-white transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Enregistrer</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
