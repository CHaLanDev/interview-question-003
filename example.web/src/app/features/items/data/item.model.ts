export interface SaveItem {
  code: string;
  name: string;
  unit: string;
  isActive: boolean;
}

export interface Item extends SaveItem {
  id: number;
}
