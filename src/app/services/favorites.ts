import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly storageKey = 'linguacross-favorites';

  private readonly favoriteIds = signal<number[]>(this.loadFavorites());

  readonly favorites = this.favoriteIds.asReadonly();

  // MUATKAN KEGEMARAN

  private loadFavorites(): number[] {
    try {
      const saved = localStorage.getItem(this.storageKey);

      const data = saved ? JSON.parse(saved) : [];

      return Array.isArray(data) ? data.filter((id) => typeof id === 'number') : [];
    } catch {
      return [];
    }
  }

  // SEMAK STATUS KEGEMARAN

  isFavorite(id: number): boolean {
    return this.favoriteIds().includes(id);
  }

  // TAMBAH ATAU BUANG KEGEMARAN

  toggleFavorite(id: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );

    this.saveFavorites();
  }

  // SIMPAN KEGEMARAN

  private saveFavorites(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.favoriteIds()));
    } catch (error) {
      console.error('Ralat menyimpan kegemaran:', error);
    }
  }

  // JUMLAH KEGEMARAN

  get count(): number {
    return this.favoriteIds().length;
  }
}
