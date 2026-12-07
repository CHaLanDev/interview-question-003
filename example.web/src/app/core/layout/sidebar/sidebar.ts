import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MenuItem, MenuService } from '@core/menu/menu.service';
import { TslPipe } from '@core/i18n/tsl.pipe';

@Component({
  selector: 'app-sidebar',
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, TslPipe],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  private readonly menuService = inject(MenuService);

  readonly collapsed = input<boolean>(false);
  readonly navigate = output<void>();
  readonly expandedMenus = signal<Set<string>>(new Set());
  readonly menuItems = this.menuService.items;

  toggleMenu(id: string): void {
    const expanded = new Set(this.expandedMenus());
    if (expanded.has(id)) {
      expanded.delete(id);
    } else {
      expanded.add(id);
    }
    this.expandedMenus.set(expanded);
  }

  isExpanded(id: string): boolean {
    return this.expandedMenus().has(id);
  }

  hasChildren(item: MenuItem): boolean {
    return (item.Children?.length ?? 0) > 0;
  }

  isRoute(item: MenuItem): boolean {
    return !!item.Link?.startsWith('/');
  }
}
