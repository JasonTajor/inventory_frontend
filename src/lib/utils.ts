import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatFormalId(prefix: string, dbId: string) {
  if (!dbId) return `${prefix}-????`;
  const idStr = dbId.toString();
  const slice = idStr.slice(-4).toUpperCase();
  return `${prefix}-${slice}`;
}
