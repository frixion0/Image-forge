'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useImageStore, GenerationSettings } from '@/store/image-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Sparkles, Zap, Shield, Layers, Wand2, ChevronDown, Expand, Maximize2 } from 'lucide-react';
import { ModelModal } from './model-modal';
import { AspectRatioModal } from './aspect-ratio-modal';

export function AdvancedControls() {
  const { settings, updateSettings } = useImageStore();
  const [modelModalOpen, setModelModalOpen] = useState(false);
  const [aspectRatioModalOpen, setAspectRatioModalOpen] = useState(false);

  const selectedModel = settings.model;
  const currentAspectRatio = `${settings.width}:${settings.height}`;

  return (
    <>
      <Card className="glass-card border-0">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-white">
            <Settings className="h-5 w-5 text-purple-400" />
            Advanced Controls
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Model Selection - Opens Modal */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-100 flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-purple-400" />
              AI Model
            </Label>
            <Button
              onClick={() => setModelModalOpen(true)}
              variant="outline"
              className="w-full justify-between h-11 glass-card border-gray-700 text-gray-200 hover:bg-gray-800 hover:text-white"
            >
              <span className="truncate max-w-[200px]">
                {selectedModel.split('/').pop() || selectedModel}
              </span>
              <Expand className="h-4 w-4" />
            </Button>
          </div>

          {/* Aspect Ratio - Opens Modal */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-100">Aspect Ratio</Label>
            <Button
              onClick={() => setAspectRatioModalOpen(true)}
              variant="outline"
              className="w-full justify-between h-11 glass-card border-gray-700 text-gray-200 hover:bg-gray-800 hover:text-white"
            >
              <span>{settings.width} x {settings.height}</span>
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Dimensions Display */}
          <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-200">Width:</span>
                <span className="ml-2 font-mono text-purple-300">{settings.width}px</span>
              </div>
              <div>
                <span className="text-gray-200">Height:</span>
                <span className="ml-2 font-mono text-purple-300">{settings.height}px</span>
              </div>
            </div>
          </div>

          {/* Seed Input */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-100">Seed (Optional)</Label>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Random"
                value={settings.seed || ''}
                onChange={(e) =>
                  updateSettings({ seed: e.target.value ? parseInt(e.target.value) : undefined })
                }
                className="glass-input text-gray-200 placeholder-gray-500 h-11"
              />
              <button
                onClick={() => updateSettings({ seed: Math.floor(Math.random() * 999999999) })}
                className="px-3 h-11 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 transition-colors"
                title="Generate random seed"
              >
                <Zap className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-gray-400">Leave empty for random seed</p>
          </div>

          {/* Toggle Options */}
          <div className="space-y-4 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <Label htmlFor="enhance" className="text-sm text-gray-100 cursor-pointer">
                  High Quality
                </Label>
              </div>
              <Switch
                id="enhance"
                checked={settings.enhance}
                onCheckedChange={(checked) => updateSettings({ enhance: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-purple-400" />
                <Label htmlFor="safe" className="text-sm text-gray-100 cursor-pointer">
                  Safe Mode
                </Label>
              </div>
              <Switch
                id="safe"
                checked={settings.safe}
                onCheckedChange={(checked) => updateSettings({ safe: checked })}
              />
            </div>
          </div>

          {/* Number of Images */}
          <div className="space-y-2 pt-2 border-t border-white/10">
            <Label className="text-sm font-medium text-gray-100 flex items-center gap-2">
              <Layers className="h-4 w-4 text-purple-400" />
              Number of Images
            </Label>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() => updateSettings({ count: num })}
                  className={`py-3 rounded-lg border transition-all ${
                    settings.count === num
                      ? 'bg-purple-600/30 border-purple-500 text-purple-300'
                      : 'bg-gray-800/50 border-gray-700 text-gray-200 hover:border-purple-500/50 hover:text-gray-100'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <ModelModal open={modelModalOpen} onOpenChange={setModelModalOpen} />
      <AspectRatioModal open={aspectRatioModalOpen} onOpenChange={setAspectRatioModalOpen} />
    </>
  );
}
