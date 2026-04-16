import { create } from 'zustand';

export interface GeneratedImage {
  id: string;
  prompt: string;
  imageUrl: string;
  width: number;
  height: number;
  seed?: number;
  model: string;
  createdAt: Date;
}

export interface GenerationSettings {
  width: number;
  height: number;
  seed?: number;
  model: string;
  enhance: boolean;
  safe: boolean;
  count: number;
}

interface ImageStore {
  images: GeneratedImage[];
  isGenerating: boolean;
  currentPrompt: string;
  settings: GenerationSettings;
  addImage: (image: GeneratedImage) => void;
  removeImage: (id: string) => void;
  clearImages: () => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setCurrentPrompt: (prompt: string) => void;
  updateSettings: (settings: Partial<GenerationSettings>) => void;
  resetSettings: () => void;
}

const defaultSettings: GenerationSettings = {
  width: 1024,
  height: 1024,
  seed: undefined,
  model: 'gpt-image-1',
  enhance: false,
  safe: true,
  count: 1,
};

export const useImageStore = create<ImageStore>((set) => ({
  images: [],
  isGenerating: false,
  currentPrompt: '',
  settings: defaultSettings,

  addImage: (image) => set((state) => ({
    images: [image, ...state.images],
  })),

  removeImage: (id) => set((state) => ({
    images: state.images.filter((img) => img.id !== id),
  })),

  clearImages: () => set({ images: [] }),

  setIsGenerating: (isGenerating) => set({ isGenerating }),

  setCurrentPrompt: (prompt) => set({ currentPrompt: prompt }),

  updateSettings: (newSettings) => set((state) => ({
    settings: { ...state.settings, ...newSettings },
  })),

  resetSettings: () => set({ settings: defaultSettings }),
}));
