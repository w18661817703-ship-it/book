
export interface BookPage {
  title?: string;
  text?: string;
  imagePrompt: string;
  imageUrl?: string;
  type: 'cover' | 'inner_cover' | 'endpaper' | 'content' | 'end_page' | 'back_cover';
}

export interface Storybook {
  title: string;
  author: string;
  pages: BookPage[];
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  GENERATING_TEXT = 'GENERATING_TEXT',
  GENERATING_IMAGES = 'GENERATING_IMAGES',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
