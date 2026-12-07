import { InjectionToken, Pipe, PipeTransform, Provider, inject } from '@angular/core';
import { LanguageService } from './language.service';

export const TRANSLATION_SCOPE = new InjectionToken<string>('TRANSLATION_SCOPE');

export function provideTranslationScope(scope: string): Provider {
  return { provide: TRANSLATION_SCOPE, useValue: scope };
}

@Pipe({ name: 'tsl', standalone: true, pure: false })
export class TslPipe implements PipeTransform {
  private readonly language = inject(LanguageService);
  private readonly scope = inject(TRANSLATION_SCOPE, { optional: true });

  transform(key: string, fallback?: string): string {
    return this.language.translate(key, this.scope, fallback);
  }
}
