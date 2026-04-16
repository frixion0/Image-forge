'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Wand2, Sparkles } from 'lucide-react';
import { useImageStore } from '@/store/image-store';

// Puter.ai models
const models = [
  { label: 'Gemini 2.5 Flash Image Preview', value: 'gemini-2.5-flash-image-preview', category: 'Google' },
  { label: 'Google Flash Image 2.5', value: 'google/flash-image-2.5', category: 'Google' },
  { label: 'Imagen 4.0 Fast', value: 'google/imagen-4.0-fast', category: 'Google' },
  { label: 'Imagen 4.0 Preview', value: 'google/imagen-4.0-preview', category: 'Google' },
  { label: 'Imagen 4.0 Ultra', value: 'google/imagen-4.0-ultra', category: 'Google' },
  { label: 'GPT Image 1.5', value: 'gpt-image-1.5', category: 'OpenAI' },
  { label: 'GPT Image 1', value: 'gpt-image-1', category: 'OpenAI' },
  { label: 'GPT Image 1 Mini', value: 'gpt-image-1-mini', category: 'OpenAI' },
  { label: 'DALL-E 3', value: 'dall-e-3', category: 'OpenAI' },
  { label: 'DALL-E 2', value: 'dall-e-2', category: 'OpenAI' },
  { label: 'ByteDance Seedream 3.0', value: 'ByteDance-Seed/Seedream-3.0', category: 'ByteDance' },
  { label: 'ByteDance Seedream 4.0', value: 'ByteDance-Seed/Seedream-4.0', category: 'ByteDance' },
  { label: 'HiDream I1 Dev', value: 'HiDream-ai/HiDream-I1-Dev', category: 'HiDream' },
  { label: 'HiDream I1 Fast', value: 'HiDream-ai/HiDream-I1-Fast', category: 'HiDream' },
  { label: 'HiDream I1 Full', value: 'HiDream-ai/HiDream-I1-Full', category: 'HiDream' },
  { label: 'DreamShaper', value: 'Lykon/DreamShaper', category: 'Other' },
  { label: 'Qwen Image', value: 'Qwen/Qwen-Image', category: 'Other' },
  { label: 'Juggernaut Pro Flux', value: 'RunDiffusion/Juggernaut-pro-flux', category: 'Flux' },
  { label: 'Juggernaut Lightning Flux', value: 'Rundiffusion/Juggernaut-Lightning-Flux', category: 'Flux' },
  { label: 'FLUX.1 Canny Pro', value: 'black-forest-labs/FLUX.1-Canny-pro', category: 'Flux' },
  { label: 'FLUX.1 Dev', value: 'black-forest-labs/FLUX.1-dev', category: 'Flux' },
  { label: 'FLUX.1 Dev LoRA', value: 'black-forest-labs/FLUX.1-dev-lora', category: 'Flux' },
  { label: 'FLUX.1 Kontext Dev', value: 'black-forest-labs/FLUX.1-kontext-dev', category: 'Flux' },
  { label: 'FLUX.1 Kontext Max', value: 'black-forest-labs/FLUX.1-kontext-max', category: 'Flux' },
  { label: 'FLUX.1 Kontext Pro', value: 'black-forest-labs/FLUX.1-kontext-pro', category: 'Flux' },
  { label: 'FLUX.1 Krea Dev', value: 'black-forest-labs/FLUX.1-krea-dev', category: 'Flux' },
  { label: 'FLUX.1 Pro', value: 'black-forest-labs/FLUX.1-pro', category: 'Flux' },
  { label: 'FLUX.1 Schnell', value: 'black-forest-labs/FLUX.1-schnell', category: 'Flux' },
  { label: 'FLUX.1 Schnell Free', value: 'black-forest-labs/FLUX.1-schnell-Free', category: 'Flux' },
  { label: 'FLUX.1.1 Pro', value: 'black-forest-labs/FLUX.1.1-pro', category: 'Flux' },
  { label: 'Ideogram 3.0', value: 'ideogram/ideogram-3.0', category: 'Other' },
  { label: 'Stable Diffusion 3 Medium', value: 'stabilityai/stable-diffusion-3-medium', category: 'Stability AI' },
  { label: 'Stable Diffusion XL', value: 'stabilityai/stable-diffusion-xl-base-1.0', category: 'Stability AI' },
];

// Group models by category
const categories = [...new Set(models.map(m => m.category))];

interface ModelModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ModelModal({ open, onOpenChange }: ModelModalProps) {
  const { settings, updateSettings } = useImageStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredModels = models.filter(m =>
    m.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectModel = (modelValue: string) => {
    updateSettings({ model: modelValue });
    onOpenChange(false);
    setSearchTerm('');
  };

  const selectedModel = models.find(m => m.value === settings.model);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] glass-card border-0 bg-gray-900/95">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Wand2 className="h-5 w-5 text-purple-400" />
            Select AI Model
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Search */}
          <input
            type="text"
            placeholder="Search models..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />

          {/* Current Selection */}
          {selectedModel && (
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <p className="text-xs text-gray-200 mb-1">Current Selection</p>
              <p className="text-sm font-medium text-purple-200">{selectedModel.label}</p>
            </div>
          )}

          {/* Models List */}
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4">
              {categories.map(category => {
                const categoryModels = filteredModels.filter(m => m.category === category);
                if (categoryModels.length === 0) return null;

                return (
                  <div key={category}>
                    <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                      {category}
                    </h3>
                    <div className="space-y-1">
                      {categoryModels.map(model => (
                        <button
                          key={model.value}
                          onClick={() => handleSelectModel(model.value)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg transition-all ${
                            settings.model === model.value
                              ? 'bg-purple-600/30 border border-purple-500/50 text-purple-200'
                              : 'bg-gray-800/50 hover:bg-gray-800 border border-transparent text-gray-200 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {settings.model === model.value && (
                              <Sparkles className="h-4 w-4 text-purple-400" />
                            )}
                            <span className="text-sm">{model.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}

              {filteredModels.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  No models found matching "{searchTerm}"
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
