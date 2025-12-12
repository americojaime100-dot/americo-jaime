export enum AppView {
  WEBSITE = 'WEBSITE',
  DASHBOARD = 'DASHBOARD',
  VIDEO_STUDIO = 'VIDEO_STUDIO',
  THUMBNAIL_STUDIO = 'THUMBNAIL_STUDIO',
  IMAGE_STUDIO = 'IMAGE_STUDIO',
  CHARACTER_STUDIO = 'CHARACTER_STUDIO',
  PRICING = 'PRICING'
}

export enum VideoFormat {
  LANDSCAPE_16_9 = '16:9',
  PORTRAIT_9_16 = '9:16',
  SQUARE_1_1 = '1:1'
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface GeneratedAsset {
  id: string;
  url: string;
  type: 'video' | 'image' | 'audio';
  prompt: string;
  createdAt: Date;
}

export interface UserStats {
  credits: number;
  projectsCreated: number;
  hoursSaved: number;
  plan: 'Gratuito' | 'Pro' | 'Studio';
}