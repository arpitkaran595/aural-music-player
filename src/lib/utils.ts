import { type ClassValue, clsx } from 'clsx';


// Note: We are using vanilla CSS modules/classes mostly, but this helper is useful if we were using tailwind.
// Since we are NOT using tailwind as per instructions (or rather, using vanilla CSS), 
// we can simplify this to just clsx, but keeping the signature specifically for conditional classes.

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
