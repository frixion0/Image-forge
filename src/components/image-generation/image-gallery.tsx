'use client';

import { useState } from 'react';
import { useImageStore, GeneratedImage } from '@/store/image-store';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Trash2, ZoomIn, Copy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

export function ImageGallery() {
  const { images, removeImage, clearImages } = useImageStore();
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  const handleDownload = async (image: GeneratedImage) => {
    try {
      const response = await fetch(image.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `generated-${image.id}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success('Image downloaded successfully!');
    } catch (error) {
      console.error('Error downloading image:', error);
      toast.error('Failed to download image');
    }
  };

  const handleCopyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    toast.success('Prompt copied to clipboard!');
  };

  const handleDelete = (id: string) => {
    removeImage(id);
    toast.success('Image deleted');
  };

  if (images.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-12 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-purple-500/10 flex items-center justify-center">
            <ZoomIn className="h-10 w-10 text-purple-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-200">No images yet</h3>
          <p className="text-gray-400">
            Enter a prompt and click "Generate Image" to create your first AI artwork
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {/* Gallery Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-200">
            Generated Images ({images.length})
          </h2>
          {images.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => clearImages()}
              className="glass-card border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="glass-card border-0 overflow-hidden group">
                <div className="relative aspect-square">
                  <img
                    src={image.imageUrl}
                    alt={image.prompt}
                    className="w-full h-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                    onClick={() => setSelectedImage(image)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleDownload(image)}
                        className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border-0"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleCopyPrompt(image.prompt)}
                        className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border-0"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleDelete(image.id)}
                        className="bg-red-500/20 hover:bg-red-500/30 backdrop-blur-sm text-white border-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="p-3 space-y-2">
                  <p className="text-xs text-gray-400 line-clamp-2">{image.prompt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{image.width}x{image.height}</span>
                    <span>{formatDistanceToNow(new Date(image.createdAt), { addSuffix: true })}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Preview Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-full glass-card border-0 bg-gray-900/95">
          {selectedImage && (
            <>
              <DialogHeader>
                <DialogTitle className="text-gray-200">Generated Image</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.prompt}
                  className="w-full rounded-lg"
                />
                <div className="space-y-2">
                  <p className="text-sm text-gray-300">{selectedImage.prompt}</p>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                    <span className="px-2 py-1 rounded bg-purple-500/10 text-purple-300">
                      {selectedImage.model}
                    </span>
                    <span className="px-2 py-1 rounded bg-purple-500/10 text-purple-300">
                      {selectedImage.width}x{selectedImage.height}
                    </span>
                    {selectedImage.seed && (
                      <span className="px-2 py-1 rounded bg-purple-500/10 text-purple-300">
                        Seed: {selectedImage.seed}
                      </span>
                    )}
                    <span className="px-2 py-1 rounded bg-purple-500/10 text-purple-300">
                      {formatDistanceToNow(new Date(selectedImage.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
