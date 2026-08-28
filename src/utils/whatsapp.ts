export const DEFAULT_WHATSAPP_PHONE = '2290190821282';
export const DISPLAY_PHONE = '01 90 82 12 82';

export interface DateDetails {
  recipientName?: string;
  selectedDate: string;
  selectedTime: string;
  activityTitle: string;
  activityTagline?: string;
  specialNote?: string;
}

/**
 * Clean phone number to ensure proper international format for WhatsApp
 */
export function cleanPhoneNumber(rawPhone: string): string {
  let cleaned = rawPhone.replace(/\D/g, '');

  // If already full international Côte d'Ivoire (13 digits starting with 225)
  if (cleaned.startsWith('225') && cleaned.length === 13) {
    return cleaned;
  }

  // If entered as 10 digits starting with 01, 05, 07 (Ivory Coast mobile)
  if (cleaned.length === 10 && (cleaned.startsWith('01') || cleaned.startsWith('05') || cleaned.startsWith('07'))) {
    return `229${cleaned}`;
  }

  // If entered as 8 digits (old CI format), fallback
  if (cleaned.length === 8) {
    return `229${cleaned}`;
  }

  // Fallback to default if empty or too short
  if (cleaned.length < 8) {
    return DEFAULT_WHATSAPP_PHONE;
  }

  return cleaned;
}

/**
 * Builds the romantic WhatsApp message
 */
export function buildWhatsAppMessage(details: DateDetails): string {
  const namePart = details.recipientName ? `C'est ${details.recipientName} ! ` : '';
  const notePart = details.specialNote ? `\n💌 Petite envie particulière : "${details.specialNote}"` : '';

  return (
    `Coucou mon amour ! 🥰✨\n\n` +
    `${namePart}C'est officiel, j'ai dit OUI pour sortir avec toi ! ❤️\n\n` +
    `Voici le programme de notre rendez-vous :\n` +
    `📅 Date : ${details.selectedDate}\n` +
    `⏰ Heure : ${details.selectedTime}\n` +
    `🌹 Activité choisie : ${details.activityTitle}${details.activityTagline ? ` (${details.activityTagline})` : ''}` +
    `${notePart}\n\n` +
    `« Sois prête pour ${details.selectedTime}, je passerai te prendre ! » 🚗🌹\n\n` +
    `J'ai trop hâte, à très bientôt ! Bisous 💕✨`
  );
}

/**
 * Generates the full WhatsApp URL targeted to the user's phone number
 */
export function getWhatsAppUrl(phone: string = DEFAULT_WHATSAPP_PHONE, details: DateDetails): string {
  const cleanPhone = cleanPhoneNumber(phone);
  const message = buildWhatsAppMessage(details);
  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
}

/**
 * Generates the SMS URL targeted to the user's phone number
 */
export function getSmsUrl(phone: string = DEFAULT_WHATSAPP_PHONE, details: DateDetails): string {
  const cleanPhone = cleanPhoneNumber(phone);
  const message = `Coucou ! J'ai dit OUI ❤️ Rendez-vous ${details.selectedDate} à ${details.selectedTime} pour ${details.activityTitle} ! Sois prêt ✨`;
  return `sms:+${cleanPhone}?body=${encodeURIComponent(message)}`;
}
