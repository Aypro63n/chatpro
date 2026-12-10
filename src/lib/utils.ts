import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getAvatarUrl(photoURL?: string, seed?: string): string {
  if (photoURL && photoURL.trim() !== '' && !photoURL.includes('dicebear.com/7.x/avataaars') && !photoURL.includes('dicebear.com/7.x/identicon')) {
    return photoURL;
  }
  const s = seed || 'User';
  return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(s)}&backgroundColor=0095F6,2563EB,4F46E5,7C3AED&fontFamily=sans-serif`;
}

export function sanitizeMessageText(text: string): string {
  const badWords = ['spamword', 'badword', 'violation'];
  let sanitized = text;
  badWords.forEach(word => {
    const regex = new RegExp(word, 'gi');
    sanitized = sanitized.replace(regex, '***');
  });
  return sanitized;
}
