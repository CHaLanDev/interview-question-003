import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { NzI18nService, en_US, th_TH } from 'ng-zorro-antd/i18n';
import { firstValueFrom } from 'rxjs';

export type AppLanguage = 'en' | 'th';

export const DEFAULT_LANGUAGE: AppLanguage = 'th';

type Strings = Record<string, string | null>;

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly http = inject(HttpClient);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly nzI18n = inject(NzI18nService);

  readonly current = signal<AppLanguage>(DEFAULT_LANGUAGE);
  private readonly strings = signal<Record<AppLanguage, Strings>>({ en: {}, th: {} });
  private readonly loaded = new Set<AppLanguage>();

  async init(): Promise<void> {
    if (!this.isBrowser) {
      return;
    }
    await this.load('en');
    await this.use(this.readSaved() ?? DEFAULT_LANGUAGE);
  }

  async use(lang: AppLanguage): Promise<void> {
    await this.load(lang);
    this.current.set(lang);
    this.nzI18n.setLocale(lang === 'th' ? th_TH : en_US);
    this.save(lang);
    if (this.isBrowser) {
      document.documentElement.lang = lang;
    }
  }

  translate(key: string, scope?: string | null, fallback?: string): string {
    const fullKey = scope ? `${scope.toLowerCase()}>${key}` : key;
    const all = this.strings();
    return all[this.current()][fullKey] || all.en[fullKey] || fallback || key;
  }

  private async load(lang: AppLanguage): Promise<void> {
    if (!this.isBrowser || this.loaded.has(lang)) {
      return;
    }
    try {
      const file = await firstValueFrom(this.http.get<Record<string, Strings>>(`/languages/${lang}.json`));
      this.strings.update((all) => ({ ...all, [lang]: file[lang] ?? {} }));
      this.loaded.add(lang);
    } catch {
    }
  }

  private readSaved(): AppLanguage | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' || saved === 'th' ? saved : null;
    } catch {
      return null;
    }
  }

  private save(lang: AppLanguage): void {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
    }
  }
}
