import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Authentication utility function
export function isAuthenticated(): boolean {
  // Get token from localStorage directly
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  if (!token) {
    return false;
  }

  try {
    // Decode the JWT token to check if it's valid
    const parts = token.split('.');
    if (parts.length !== 3) {
      return false;
    }

    const payload = JSON.parse(atob(parts[1]));
    const currentTime = Math.floor(Date.now() / 1000);

    // Check if token is expired
    return payload.exp > currentTime;
  } catch {
    return false;
  }
}
