import { Component, inject, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WORDS, FalseFriend } from '../../data/words';
import { AudioService } from '../../services/audio.service';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites implements OnDestroy {
  readonly audioService = inject(AudioService);
  readonly favoritesService = inject(FavoritesService);

  words: FalseFriend[] = WORDS;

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

  // SENARAI PERKATAAN KEGEMARAN

  get favoriteWords(): FalseFriend[] {
    return this.words
      .filter((word) => this.favoritesService.isFavorite(word.id))
      .sort((a, b) => this.getDisplayWord(a).localeCompare(this.getDisplayWord(b), 'ms'));
  }

  // JUMLAH KEGEMARAN

  get favoriteCount(): number {
    return this.favoriteWords.length;
  }

  // FUNGSI KEGEMARAN

  toggleFavorite(id: number): void {
    const word = this.words.find((word) => word.id === id);

    if (
      word &&
      this.isFavorite(id) &&
      (this.isPlaying(word.kelantanAudio) || this.isPlaying(word.japaneseAudio))
    ) {
      this.audioService.stopAudio();
    }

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
