import { Component, inject, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { WORDS, FalseFriend } from '../../data/words';
import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnDestroy {
  readonly audioService = inject(AudioService);

  words: FalseFriend[] = WORDS;

  searchQuery: string = '';

  alphabet: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  selectedLetter: string = '';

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

  selectLetter(letter: string): void {
    this.audioService.stopAudio();

    this.searchQuery = '';

    this.selectedLetter = this.selectedLetter === letter ? '' : letter;
  }

  onSearchChange(): void {
    this.audioService.stopAudio();
    this.selectedLetter = '';
  }

  get filteredWords(): FalseFriend[] {
    const query = this.normalizeText(this.searchQuery);

    return this.words
      .filter((word) => {
        const matchesSearch =
          this.getDisplayWord(word).includes(query) ||
          this.normalizeText(word.kelantan).includes(query) ||
          this.normalizeText(word.kelantanMeaning).includes(query) ||
          this.normalizeText(word.japanese).includes(query) ||
          this.normalizeText(word.romaji).includes(query) ||
          this.normalizeText(word.japaneseMeaning).includes(query);

        const matchesLetter =
          !this.selectedLetter || this.getFirstLetter(word) === this.selectedLetter;

        return matchesSearch && matchesLetter;
      })
      .sort((a, b) => this.getDisplayWord(a).localeCompare(this.getDisplayWord(b), 'ms'));
  }

  get previewWords(): FalseFriend[] {
    return this.filteredWords.slice(0, 5);
  }

  get displayedWords(): FalseFriend[] {
    return this.searchQuery.trim() || this.selectedLetter ? this.filteredWords : this.previewWords;
  }

  clearSearch(): void {
    this.audioService.stopAudio();
    this.searchQuery = '';
  }

  resetFilter(): void {
    this.audioService.stopAudio();
    this.searchQuery = '';
    this.selectedLetter = '';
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
