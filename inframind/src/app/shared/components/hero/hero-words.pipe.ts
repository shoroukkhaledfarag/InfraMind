import { Pipe, PipeTransform } from '@angular/core';

export interface HeroWord {
  text: string;
  accent: boolean;
}

/**
 * Splits a headline into words for the word-by-word intro.
 * Words belonging to `accent` (a phrase at the end of the title) are flagged
 * so they can be highlighted.
 */
@Pipe({ name: 'heroWords', standalone: true })
export class HeroWordsPipe implements PipeTransform {
  transform(title: string, accent = ''): HeroWord[] {
    const words = (title || '').split(/\s+/).filter(Boolean);
    const accentCount = accent && title.trim().endsWith(accent.trim()) ? accent.trim().split(/\s+/).length : 0;
    const firstAccent = words.length - accentCount;
    return words.map((text, i) => ({ text, accent: i >= firstAccent }));
  }
}
