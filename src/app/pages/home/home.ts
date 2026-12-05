import { Component, inject, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { WORDS, FalseFriend } from '../../data/words';
import { AudioService } from '../../services/audio.service';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnDestroy {
  readonly audioService = inject(AudioService);
  readonly favoritesService = inject(FavoritesService);

  words: FalseFriend[] = WORDS;

  searchQuery: string = '';

  alphabet: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  selectedLetter: string = '';

  // NORMALISASI TEKS

  normalizeText(text: string): string {
    return text
      .normalize('NFKC')
      .toLowerCase()
      .trim()
      .replace(/ɛ/g, 'e')
      .replace(/ɔ/g, 'o')
      .replace(/tʃ/g, 'c')
      .replace(/ʃ/g, 'sy')
      .replace(/ŋ/g, 'ng')
      .replace(/ɲ/g, 'ny')
      .replace(/ə/g, 'e')
      .replace(/[\u30A1-\u30F6]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
  }

  getDisplayWord(word: FalseFriend): string {
    return this.normalizeText(word.kelantan);
  }

  getFirstLetter(word: FalseFriend): string {
    return this.getDisplayWord(word).charAt(0).toUpperCase();
  }

  hasLetter(letter: string): boolean {
    return this.words.some((word) => this.getFirstLetter(word) === letter);
  }

  // NAVIGASI ABJAD

  selectLetter(letter: string): void {
    this.audioService.stopAudio();

    this.searchQuery = '';

    this.selectedLetter = this.selectedLetter === letter ? '' : letter;
  }

  // CARIAN MASA NYATA

  onSearchChange(): void {
    this.audioService.stopAudio();
    this.selectedLetter = '';
  }

  // KEUTAMAAN HASIL CARIAN

  getSearchRank(word: FalseFriend, query: string): number {
    const kelantan = this.normalizeText(word.kelantan);
    const japanese = this.normalizeText(word.japanese);
    const romaji = this.normalizeText(word.romaji);

    const kelantanMeaning = this.normalizeText(word.kelantanMeaning);

    const japaneseMeaning = this.normalizeText(word.japaneseMeaning);

    const searchFields = [kelantan, japanese, romaji];

    // Padanan tepat

    if (searchFields.some((field) => field === query)) {
      return 1;
    }

    // Padanan awalan

    if (searchFields.some((field) => field.startsWith(query))) {
      return 2;
    }

    if (query.length === 1) {
      return 0;
    }

    // Padanan sebahagian perkataan

    if (searchFields.some((field) => field.includes(query))) {
      return 3;
    }

    // Padanan makna

    if (kelantanMeaning.includes(query) || japaneseMeaning.includes(query)) {
      return 4;
    }

    return 0;
  }

  // PENAPISAN DAN SUSUNAN HASIL CARIAN

  get filteredWords(): FalseFriend[] {
    const query = this.normalizeText(this.searchQuery);

    return this.words

      .filter((word) => {
        const matchesLetter =
          !this.selectedLetter || this.getFirstLetter(word) === this.selectedLetter;

        const matchesSearch = !query || this.getSearchRank(word, query) > 0;

        return matchesLetter && matchesSearch;
      })

      .sort((a, b) => {
        if (query) {
          const rankA = this.getSearchRank(a, query);
          const rankB = this.getSearchRank(b, query);

          if (rankA !== rankB) {
            return rankA - rankB;
          }
        }

        return this.getDisplayWord(a).localeCompare(this.getDisplayWord(b), 'ms');
      });
  }

  // PRATONTON LIMA PERKATAAN

  get previewWords(): FalseFriend[] {
    return this.filteredWords.slice(0, 5);
  }

  // PAPARAN HASIL CARIAN

  get displayedWords(): FalseFriend[] {
    return this.searchQuery.trim() || this.selectedLetter ? this.filteredWords : this.previewWords;
  }

  // KOSONGKAN CARIAN

  clearSearch(): void {
    this.audioService.stopAudio();
    this.searchQuery = '';
    this.selectedLetter = '';
  }

  // SET SEMULA PENAPIS

  resetFilter(): void {
    this.audioService.stopAudio();
    this.searchQuery = '';
    this.selectedLetter = '';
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
