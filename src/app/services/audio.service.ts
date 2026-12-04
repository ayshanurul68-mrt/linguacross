import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private audio: HTMLAudioElement | null = null;

  readonly currentAudio = signal<string | null>(null);

  readonly errorMessage = signal<string | null>(null);

  playAudio(path: string): void {
    if (this.currentAudio() === path) {
      this.stopAudio();
      return;
    }

    this.stopAudio();
    this.errorMessage.set(null);

    const audio = new Audio(path);

    this.audio = audio;
    this.currentAudio.set(path);

    audio.onended = () => {
      if (this.audio === audio) {
        this.stopAudio();
      }
    };

    audio.onerror = () => {
      if (this.audio === audio) {
        this.stopAudio();
        this.errorMessage.set('Audio tidak dapat dimainkan.');
      }
    };

    audio.play().catch((error) => {
      if (this.audio === audio) {
        console.error('Ralat audio:', error);
        this.stopAudio();
        this.errorMessage.set('Audio tidak dapat dimainkan.');
      }
    });
  }

  stopAudio(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio = null;
    }

    this.currentAudio.set(null);
  }

  isPlaying(path: string): boolean {
    return this.currentAudio() === path;
  }
}
