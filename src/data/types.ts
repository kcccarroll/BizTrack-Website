export type MockName =
  | 'dashboard' | 'file' | 'leads' | 'reports' | 'disputes' | 'letter' | 'mailing' | 'application' | 'deals' | 'offers' | 'matching'
  | 'workflow' | 'inbox' | 'portals' | 'affiliates' | 'billing' | 'analytics' | 'team' | 'audit' | 'forms' | 'assistant';

export type Block =
  | { type: 'split'; h: string; p: string[]; mock: MockName; points?: string[]; tone?: 'alt' }
  | { type: 'duo'; h: string; credit: [string, string]; funding: [string, string] }
  | { type: 'steps'; h: string; intro?: string; steps: [string, string][]; tone?: 'alt' | 'dark' }
  | { type: 'note'; h: string; p: string[] }
  | { type: 'theme'; h: string; p: string };
