import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Online booking site (Select & Book). Used by the "Book Online" buttons; opens in a new tab.
export const BOOK_ONLINE_URL = "https://skyline-hospitals.selectandbook.com";
