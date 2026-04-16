'use client';

import { PromptInput } from '@/components/image-generation/prompt-input';
import { AdvancedControls } from '@/components/image-generation/advanced-controls';
import { ImageGallery } from '@/components/image-generation/image-gallery';
import { ApiTester } from '@/components/api/api-tester';
import { ApiDocs } from '@/components/api/api-docs';
import { GitHubPushButton } from '@/components/github/github-push-button';
import { useImageStore } from '@/store/image-store';
import { Sparkles, Image as ImageIcon, Code2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  const { images } = useImageStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 text-gray-100">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Main Content */}
      <div className="relative min-h-screen flex flex-col">
        {/* Header */}
        <header className="glass border-b border-white/5 sticky top-0 z-50 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold gradient-text">AI Image Studio</h1>
                  <p className="text-xs text-gray-500">AI-Powered Image Generation</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GitHubPushButton />
                <span className="px-3 py-1 rounded-full text-xs font-medium glass-card text-purple-300">
                  {images.length} images generated
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 container mx-auto px-4 py-6">
          <Tabs defaultValue="studio" className="w-full">
            <TabsList className="mb-6 bg-gray-800/50 border border-gray-700">
              <TabsTrigger value="studio" className="data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">
                <ImageIcon className="h-4 w-4 mr-2" />
                Image Studio
              </TabsTrigger>
              <TabsTrigger value="api-test" className="data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">
                <Code2 className="h-4 w-4 mr-2" />
                API Test
              </TabsTrigger>
              <TabsTrigger value="api-docs" className="data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">
                <Code2 className="h-4 w-4 mr-2" />
                API Docs
              </TabsTrigger>
            </TabsList>

            {/* Image Studio Tab */}
            <TabsContent value="studio">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Left Sidebar - Controls */}
                <aside className="lg:col-span-1 space-y-4">
                  <AdvancedControls />
                </aside>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Prompt Input Section */}
                  <section>
                    <PromptInput />
                  </section>

                  {/* Gallery Section */}
                  <section>
                    <ImageGallery />
                  </section>
                </div>
              </div>
            </TabsContent>

            {/* API Test Tab */}
            <TabsContent value="api-test">
              <div className="max-w-4xl mx-auto">
                <ApiTester />
              </div>
            </TabsContent>

            {/* API Docs Tab */}
            <TabsContent value="api-docs">
              <div className="max-w-4xl mx-auto">
                <ApiDocs />
              </div>
            </TabsContent>
          </Tabs>
        </main>

        {/* Footer */}
        <footer className="glass border-t border-white/5 mt-auto">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
              <p>
                AI Image Studio — Create stunning images with the power of artificial intelligence
              </p>
              <p className="text-xs">
                All images are generated on-demand
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
