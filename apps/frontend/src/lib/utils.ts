import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Convert Mars coordinates (lat/lon) to display format
 */
export function formatMarsCoordinates(lat: number, lon: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lon).toFixed(4)}°${lonDir}`;
}

/**
 * Parse coordinate string to lat/lon
 */
export function parseCoordinates(input: string): { lat: number; lon: number } | null {
  // Try formats: "18.65, -133.8" or "18.65°N, 133.8°W"
  const patterns = [
    /^(-?\d+\.?\d*)\s*,\s*(-?\d+\.?\d*)$/,
    /^(\d+\.?\d*)°?\s*([NS])\s*,\s*(\d+\.?\d*)°?\s*([EW])$/i,
  ];

  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match) {
      if (match.length === 3) {
        return { lat: parseFloat(match[1]), lon: parseFloat(match[2]) };
      } else if (match.length === 5) {
        const lat = parseFloat(match[1]) * (match[2].toUpperCase() === 'S' ? -1 : 1);
        const lon = parseFloat(match[3]) * (match[4].toUpperCase() === 'W' ? -1 : 1);
        return { lat, lon };
      }
    }
  }
  return null;
}

/**
 * Debounce function for search inputs
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
