import { useState } from 'react';
import { RomanticBackground } from './components/RomanticBackground';
import { HeaderBar } from './components/HeaderBar';
import { StepAsk } from './components/StepAsk';
import { StepShock } from './components/StepShock';
import { StepDateTime } from './components/StepDateTime';
import { StepActivity, ActivityOption } from './components/StepActivity';
import { StepFinal } from './components/StepFinal';
import { NameModal } from './components/NameModal';
import { sounds } from './utils/sound';
import { triggerProposalConfetti } from './utils/confetti';
import { getWhatsAppUrl, DEFAULT_WHATSAPP_PHONE, DISPLAY_PHONE } from './utils/whatsapp';
import { Edit3, MessageCircle } from 'lucide-react';

export function App() {
  // Read recipient name from URL search query (?name=...) or localStorage or default to empty
  const [recipientName, setRecipientName] = useState<string>(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const queryName = urlParams.get('name');
      if (queryName) return decodeURIComponent(queryName);

      const saved = localStorage.getItem('romantic_recipient_name');
      if (saved) return saved;
    } catch {
      // Ignore
    }
    return '';
  });

  // Read WhatsApp target phone number from URL search query (?phone=...) or localStorage or default to 0190821282
  const [whatsAppPhone, setWhatsAppPhone] = useState<string>(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const queryPhone = urlParams.get('phone');
      if (queryPhone) return queryPhone;

      const saved = localStorage.getItem('romantic_whatsapp_phone');
      if (saved) return saved;
    } catch {
      // Ignore
    }
    return DEFAULT_WHATSAPP_PHONE;
  });

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false);
  const [isNameModalOpen, setIsNameModalOpen] = useState<boolean>(false);

  // Proposal choices state
  const [selectedDate, setSelectedDate] = useState<string>('Ce vendredi');
  const [selectedTime, setSelectedTime] = useState<string>('19:30');
  const [fullDate, setFullDate] = useState<Date | undefined>(undefined);
  const [specialNote, setSpecialNote] = useState<string>('');
  const [selectedActivity, setSelectedActivity] = useState<ActivityOption>({
    id: 'resto',
    title: 'Aller au restaurant',
    shortName: 'Au restaurant',
    tagline: 'Dîner aux chandelles, bonne nourriture et regards complices',
    badge: 'Élégant & Gourmand 🍷',
    description: 'Une belle table réservée dans un cadre tamisé, des plats savoureux et une atmosphère romantique.',
    imageUrl: 'https://images.pexels.com/photos/36029879/pexels-photo-36029879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    icon: null,
  });

  // Save recipient name and phone
  const handleSaveSettings = (newName: string, newPhone: string) => {
    setRecipientName(newName);
    if (newPhone) {
      setWhatsAppPhone(newPhone);
      try {
        localStorage.setItem('romantic_whatsapp_phone', newPhone);
      } catch {
        // Ignore
      }
    }
    try {
      localStorage.setItem('romantic_recipient_name', newName);
    } catch {
      // Ignore
    }
  };

  // Toggle audio
  const handleToggleMusic = () => {
    const active = sounds.toggleMute();
    setIsBgmPlaying(active);
  };

  // Step 1 -> Step 2
  const handleStep1Accept = () => {
    sounds.playHeartChime();
    triggerProposalConfetti();
    // Auto start romantic music on first user gesture if not already playing
    if (!isBgmPlaying) {
      sounds.startRomanticBgm();
      setIsBgmPlaying(true);
    }
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step 2 -> Step 3
  const handleStep2Confirm = () => {
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step 3 -> Step 4
  const handleStep3DateTime = (data: { dateString: string; timeString: string; fullDate: Date }) => {
    setSelectedDate(data.dateString);
    setSelectedTime(data.timeString);
    setFullDate(data.fullDate);
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step 4 -> Step 5 (Finished everything! Send to WhatsApp & show final message)
  const handleStep4Activity = (activity: ActivityOption, note?: string) => {
    setSelectedActivity(activity);
    if (note) setSpecialNote(note);
    setCurrentStep(5);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Open WhatsApp automatically towards 0190821282
    const waUrl = getWhatsAppUrl(whatsAppPhone, {
      recipientName,
      selectedDate,
      selectedTime,
      activityTitle: activity.title,
      activityTagline: activity.tagline,
      specialNote: note,
    });

    try {
      window.open(waUrl, '_blank');
    } catch {
      // Fallback: StepFinal provides big green button
    }
  };

  // Reset / Edit choices from Step 5
  const handleResetToDateTime = () => {
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between text-neutral-100 font-sans selection:bg-rose-500 selection:text-white">
      {/* Dynamic Romantic Canvas/CSS Background */}
      <RomanticBackground />

      {/* Top Header & Progress */}
      <HeaderBar
        currentStep={currentStep}
        recipientName={recipientName}
        isBgmPlaying={isBgmPlaying}
        onToggleMusic={handleToggleMusic}
        onEditName={() => setIsNameModalOpen(true)}
      />

      {/* Main Interactive Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center py-4 sm:py-6">
        {currentStep === 1 && (
          <StepAsk
            recipientName={recipientName}
            onAccept={handleStep1Accept}
          />
        )}

        {currentStep === 2 && (
          <StepShock
            recipientName={recipientName}
            onConfirmYes={handleStep2Confirm}
          />
        )}

        {currentStep === 3 && (
          <StepDateTime
            initialTime={selectedTime}
            onNext={handleStep3DateTime}
          />
        )}

        {currentStep === 4 && (
          <StepActivity
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onSelectActivity={handleStep4Activity}
          />
        )}

        {currentStep === 5 && (
          <StepFinal
            recipientName={recipientName}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            fullDate={fullDate}
            selectedActivity={selectedActivity}
            specialNote={specialNote}
            whatsAppPhone={whatsAppPhone}
            onReset={handleResetToDateTime}
          />
        )}
      </main>

      {/* Romantic Footer Bar */}
      <footer className="relative z-20 w-full max-w-4xl mx-auto py-3 px-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-rose-300/60 select-none">
        <div className="flex items-center gap-2">


          <span className="hidden sm:inline-flex items-center gap-1 text-emerald-300/80 bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/20">
            <MessageCircle className="w-2.5 h-2.5 text-emerald-400" />
            <span>WhatsApp : {DISPLAY_PHONE}</span>
          </span>
        </div>

        <span className="font-light italic text-rose-200/50">
          Créé avec tout mon amour ✨
        </span>
      </footer>

      {/* Name & Phone Customization Modal */}

    </div>
  );
}

export default App;
