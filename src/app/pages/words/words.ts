import { Component, inject, OnDestroy } from '@angular/core';
import { WORDS, FalseFriend } from '../../data/words';
import { AudioService } from '../../services/audio.service';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-words',
  imports: [],
  templateUrl: './words.html',
  styleUrl: './words.css',
})
export class Words implements OnDestroy {
  readonly audioService = inject(AudioService);
  readonly favoritesService = inject(FavoritesService);

  words: FalseFriend[] = WORDS;

  alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // NORMALISASI TEKS

  normalizeText(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/ɛ/g, 'e')
      .replace(/ɔ/g, 'o')
      .replace(/tʃ/g, 'c')
      .replace(/ʃ/g, 'sy')
      .replace(/ŋ/g, 'ng')
      .replace(/ɲ/g, 'ny')
      .replace(/ə/g, 'e');
  }

  getDisplayWord(word: FalseFriend): string {
    return this.normalizeText(word.kelantan);
  }

  // SUSUNAN PERKATAAN

  get filteredWords(): FalseFriend[] {
    return [...this.words].sort((a, b) =>
      this.getDisplayWord(a).localeCompare(this.getDisplayWord(b), 'ms'),
    );
  }

  // NAVIGASI ABJAD

  getFirstLetter(word: FalseFriend): string {
    return this.getDisplayWord(word).charAt(0).toUpperCase();
  }

  hasLetter(letter: string): boolean {
    return this.words.some((word) => this.getFirstLetter(word) === letter);
  }

  scrollToLetter(letter: string): void {
    this.audioService.stopAudio();

    const word = this.filteredWords.find((word) => this.getFirstLetter(word) === letter);

    if (word) {
      document.getElementById(`word-${word.id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }

  // FUNGSI KEGEMARAN

  toggleFavorite(id: number): void {
    this.favoritesService.toggleFavorite(id);
  }

  isFavorite(id: number): boolean {
    return this.favoritesService.isFavorite(id);
  }

  // AUDIO PLAYBACK

  playAudio(path: string): void {
    this.audioService.playAudio(path);
  }

  isPlaying(path: string): boolean {
    return this.audioService.isPlaying(path);
  }

  ngOnDestroy(): void {
    this.audioService.stopAudio();
  }
}
