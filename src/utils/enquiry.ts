import type { GalleryCategory, GalleryItem } from '../data/clubData';

export interface EnquiryFormValues {
  fullName: string;
  phone: string;
  email: string;
  membershipInterest: string;
  preferredTime: string;
  notes: string;
}

export interface EnquiryValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  membershipInterest?: string;
}

export interface EnquiryValidationResult {
  isValid: boolean;
  errors: EnquiryValidationErrors;
}

export const INITIAL_ENQUIRY_VALUES: EnquiryFormValues = {
  fullName: '',
  phone: '',
  email: '',
  membershipInterest: 'Annual Membership',
  preferredTime: 'Morning (6:00 AM – 11:00 AM)',
  notes: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationResult {
  const errors: EnquiryValidationErrors = {};

  const trimmedName = values.fullName.trim();
  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const phoneDigits = normalizePhoneDigits(values.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.membershipInterest.trim()) {
    errors.membershipInterest = 'Please select a membership or enquiry option.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string {
  const cleanNumber = normalizePhoneDigits(whatsappNumber);
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function formatEnquiryWhatsAppMessage(values: EnquiryFormValues): string {
  const lines = [
    'Hello Flex Nation Club,',
    `I would like to enquire about: ${values.membershipInterest}.`,
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Preferred callback window: ${values.preferredTime}`,
  ];

  const trimmedNotes = values.notes.trim();
  if (trimmedNotes) {
    lines.push(`Goals / Notes: ${trimmedNotes}`);
  }

  return lines.join('\n');
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}
