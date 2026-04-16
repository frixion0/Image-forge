'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useImageStore } from '@/store/image-store';
import { Sparkles, Wand2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';

const examplePrompts = [
  'A mystical forest with bioluminescent plants, ethereal lighting, 8k resolution',
  'Cyberpunk cityscape at night, neon lights, rain reflections, ultra detailed',
  'Serene Japanese garden in autumn, golden hour, peaceful atmosphere',
  'Futuristic space station interior, holographic displays, clean minimal design',
  'Enchanted underwater kingdom, coral reefs, magical creatures, vibrant colors',
];

const API_URL = 'https://image-api.annemravindhrareddy.workers.dev/';

export function PromptInput() {
  const [prompt, setPrompt] = useState('');
  const { isGenerating, setIsGenerating, addImage, settings } = useImageStore();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setIsGenerating(true);

    try {
      const generatedImages = [];
      const numImages = Math.min(Math.max(settings.count, 1), 4);

      // Generate multiple images
      for (let i = 0; i < numImages; i++) {
        try {
          const res = await fetch(API_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt }),
          });

          // Check if the worker returned a successful response
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }

          // Convert the binary data (the image) into a URL the browser can see
          const blob = await res.blob();
          const imageUrl = URL.createObjectURL(blob);

          // Add to store
          addImage({
            id: uuidv4(),
            prompt,
            imageUrl,
            width: settings.width,
            height: settings.height,
            seed: settings.seed ? settings.seed + i : undefined,
            model: 'Image Generation API',
            createdAt: new Date(),
          });

          generatedImages.push(imageUrl);
        } catch (error: any) {
          console.error(`Error generating image ${i + 1}:`, error);
          // Continue with other images even if one fails
        }
      }

      if (generatedImages.length === 0) {
        throw new Error('Failed to generate any images');
      }

      const count = generatedImages.length;
      toast.success(
        `${count} image${count > 1 ? 's' : ''} generated successfully!`
      );
      setPrompt('');
    } catch (error: any) {
      console.error('Error generating image:', error);
      toast.error(error.message || 'Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExampleClick = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
            <Wand2 className="h-4 w-4 text-purple-400" />
            Your Prompt
          </label>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image you want to generate..."
            className="glass-input min-h-[120px] text-gray-200 placeholder-gray-500 resize-none focus:ring-2 focus:ring-purple-500/50"
            disabled={isGenerating}
          />
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span>{prompt.length} characters</span>
            <span>Press Enter to generate</span>
          </div>
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/25"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating {settings.count > 1 ? `${settings.count} images...` : '...'}
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Generate {settings.count > 1 ? `${settings.count} Images` : 'Image'}
              </>
            )}
          </Button>
        </motion.div>
      </div>

      {/* Example Prompts */}
      <div className="space-y-2">
        <p className="text-xs text-gray-500 font-medium">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              className="px-3 py-1.5 text-xs rounded-full glass-card text-gray-400 hover:text-gray-200 hover:border-purple-500/50 transition-all duration-300 border border-transparent"
              disabled={isGenerating}
            >
              {example.slice(0, 40)}...
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
