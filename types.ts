export interface Attachment {
  type: 'pdf' | 'img' | 'doc';
  name: string;
  url: string;
}

export interface Notice {
  id: string;
  category: 'Circulars' | 'Calendar' | 'Homework';
  date: string; // ISO date or display string like "Today"
  timestamp?: string;
  title: string;
  preview: string;
  fullContent?: string;
  attachment?: Attachment;
  isNew?: boolean;
}

export interface User {
  name: string;
  classSection: string;
  admissionNo: string;
  avatarUrl: string;
}

export enum TabOption {
  UPDATES = 'UPDATES',
  MENUS = 'MENUS'
}

export enum FilterOption {
  ALL = 'All',
  CIRCULARS = 'Circulars',
  CALENDAR = 'Calendar'
}