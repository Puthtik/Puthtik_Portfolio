import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Marker for values the owner still needs to fill in. */
export const PLACEHOLDER = "#";
export const isPlaceholder = (href?: string) => !href || href === PLACEHOLDER;
