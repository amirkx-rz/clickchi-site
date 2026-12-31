import type { ProjectCategory, ProjectItem } from '../data/siteContent';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * Converts ASCII digits (0-9) inside a string or number to Persian numerals.
 */
export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => {
    const idx = Number(digit);
    return Number.isInteger(idx) && idx >= 0 && idx <= 9 ? PERSIAN_DIGITS[idx] : digit;
  });
}

/**
 * Filters portfolio projects by selected category. Returns all items when category is 'all'.
 */
export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

/**
 * Toggles an accordion FAQ item ID. Clicking the currently open item collapses it.
 */
export function toggleFaqId(currentOpenId: string | null, clickedId: string): string | null {
  return currentOpenId === clickedId ? null : clickedId;
}

/**
 * Validates that an external link uses https or http before rendering or navigating.
 */
export function isSafeExternalUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Builds a clean copy-confirmation label for handle/domain buttons.
 */
export function formatCopiedLabel(copied: boolean, idleLabel: string): string {
  return copied ? 'کپی شد' : idleLabel;
}
