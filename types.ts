
export interface Memory {
  id: string;
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  timestamp: number;
  rotation: number;
}
