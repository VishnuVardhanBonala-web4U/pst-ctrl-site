import { businessInfo } from "@/config/business-info";

const { contact } = businessInfo;

/** Opens the phone dialer on mobile. */
export function getPhoneCallLink(): string {
  return `tel:+${contact.phoneNumber}`;
}

/** Opens a WhatsApp chat, optionally with a ready-made message typed in. */
export function getWhatsAppLink(readyMadeMessage?: string): string {
  const chatLink = `https://wa.me/${contact.whatsAppNumber}`;
  if (!readyMadeMessage) return chatLink;
  return `${chatLink}?text=${encodeURIComponent(readyMadeMessage)}`;
}

/** Opens the Instagram profile page. */
export function getInstagramProfileLink(): string {
  return `https://www.instagram.com/${contact.instagramUsername}/`;
}

/** Opens a direct message chat on Instagram. */
export function getInstagramMessageLink(): string {
  return `https://ig.me/m/${contact.instagramUsername}`;
}

export function getEmailLink(): string {
  return `mailto:${contact.email}`;
}
