'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Maximize2 } from 'lucide-react';
import { useImageStore } from '@/store/image-store';

const aspectRatios = [
  { label: '1:1 (Square)', width: 1024, height: 1024, icon: '■' },
  { label: '16:9 (Landscape)', width: 1280, height: 720, icon: '▭' },
  { label: '9:16 (Portrait)', width: 720, height: 1280, icon: '▯' },
  { label: '4:3 (Standard)', width: 1024, height: 768, icon: '▭' },
  { label: '3:4 (Portrait)', width: 768, height: 1024, icon: '▯' },
  { label: '21:9 (Ultrawide)', width: 1344, height: 576, icon: '▭' },
];

interface AspectRatioModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AspectRatioModal({ open, onOpenChange }: AspectRatioModalProps) {
  const { settings, updateSettings } = useImageStore();

  const handleSelectRatio = (width: number, height: number) => {
    updateSettings({ width, height });
    onOpenChange(false);
  };

  const currentRatio = aspectRatios.find(
    (r) => r.width === settings.width && r.height === settings.height
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px] glass-card border-0 bg-gray-900/95">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Maximize2 className="h-5 w-5 text-purple-400" />
            Select Aspect Ratio
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Current Selection */}
          {currentRatio && (
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <p className="text-xs text-gray-200 mb-1">Current Selection</p>
              <p className="text-sm font-medium text-purple-200">{currentRatio.label}</p>
              <p className="text-xs text-gray-400 mt-1">
                {currentRatio.width} x {currentRatio.height}
              </p>
            </div>
          )}

          {/* Aspect Ratios Grid */}
          <div className="grid grid-cols-2 gap-3">
            {aspectRatios.map((ratio) => {
              const isSelected = settings.width === ratio.width && settings.height === ratio.height;
              const aspect = ratio.width / ratio.height;
              
              return (
                <button
                  key={ratio.label}
                  onClick={() => handleSelectRatio(ratio.width, ratio.height)}
                  className={`relative p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'bg-purple-600/30 border-purple-500 text-purple-200'
                      : 'bg-gray-800/50 hover:bg-gray-800 border-gray-700 hover:border-gray-600 text-gray-100'
                  }`}
                >
                  {/* Preview Box */}
                  <div className="flex justify-center mb-3">
                    <div
                      className={`border-2 ${
                        isSelected ? 'border-purple-400' : 'border-gray-600'
                      }`}
                      style={{
                        width: `${Math.min(80, 80 * aspect)}px`,
                        height: `${Math.min(80, 80 / aspect)}px`,
                      }}
                    />
                  </div>
                  
                  {/* Label */}
                  <p className="text-sm font-medium text-gray-100">{ratio.label}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {ratio.width} x {ratio.height}
                  </p>
                  
                  {/* Selected Indicator */}
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
