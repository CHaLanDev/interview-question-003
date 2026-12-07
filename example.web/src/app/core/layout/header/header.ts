import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { AppLanguage, LanguageService } from '@core/i18n/language.service';
import { MenuItem, MenuService } from '@core/menu/menu.service';
import { TslPipe } from '@core/i18n/tsl.pipe';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet, TslPipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly menuService = inject(MenuService);
  private readonly languageService = inject(LanguageService);

  readonly sidebarToggle = output<void>();
  readonly currentLanguage = this.languageService.current;
  readonly menus = this.menuService.items;

  onSidebarToggle(): void {
    this.sidebarToggle.emit();
  }

  switchLanguage(lang: AppLanguage): void {
    void this.languageService.use(lang);
  }

  hasChildren(item: MenuItem): boolean {
    return (item.Children?.length ?? 0) > 0;
  }

  isRoute(item: MenuItem): boolean {
    return !!item.Link?.startsWith('/');
  }
}
