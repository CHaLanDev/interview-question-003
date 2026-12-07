import { Injectable, signal } from '@angular/core';

export interface MenuItem {
  Id: string;
  Html: string | null;
  Link: string | null;
  NewTab: boolean;
  IconClass: string | null;
  Text: string | null;
  Inactive: boolean;
  Children: readonly MenuItem[] | null;
}

function item(Id: string, Text: string, Link: string | null, IconClass: string | null = null, Children: readonly MenuItem[] | null = null): MenuItem {
  return { Id, Text, Link, IconClass, Children, Html: null, NewTab: false, Inactive: false };
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly items = signal<readonly MenuItem[]>([
    item('requests', 'Document requests', '/requests', 'fa-solid fa-file-circle-plus'),
    item('documents', 'Document approval', '/documents', 'fa-solid fa-file-signature'),
    item('items', 'Item master', '/items', 'fa-solid fa-boxes-stacked'),
  ]);
}
