'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code2, Play, Copy, Check, Download, Loader2, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

export function ApiTester() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [requestTime, setRequestTime] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratedImage(null);
    setRequestTime(null);
    const startTime = Date.now();

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const endTime = Date.now();
      setRequestTime(endTime - startTime);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate image');
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setGeneratedImage(imageUrl);

      toast.success(`Image generated successfully in ${((endTime - startTime) / 1000).toFixed(2)}s`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCurl = () => {
    const curlCommand = `curl -X POST ${window.location.origin}/api/generate \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "${prompt.replace(/"/g, '\\"')}"}' \\
  --output image.png`;

    navigator.clipboard.writeText(curlCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    toast.success('cURL command copied to clipboard');
  };

  const handleDownloadImage = () => {
    if (!generatedImage) return;

    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `generated-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('Image downloaded successfully');
  };

  const copyExample = (examplePrompt: string) => {
    setPrompt(examplePrompt);
  };

  return (
    <div className="space-y-6">
      {/* API Endpoint Card */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Code2 className="h-5 w-5 text-purple-400" />
            API Endpoint
          </CardTitle>
          <CardDescription className="text-gray-300">
            Test the image generation API directly
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Endpoint URL */}
          <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700">
            <p className="text-xs text-gray-400 mb-2">POST Endpoint</p>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-green-400 border-green-500/50 shrink-0">
                POST
              </Badge>
              <code className="text-sm text-purple-300 font-mono break-all">
                {window.location.origin}/api/generate
              </code>
            </div>
          </div>

          {/* Request Body */}
          <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700">
            <p className="text-xs text-gray-400 mb-2">Request Body</p>
            <pre className="text-sm text-gray-200 font-mono overflow-x-auto">
              {'{'}
              <br />
              {'  "prompt": "your prompt here"'}
              <br />
              {'}'}
            </pre>
          </div>

          {/* Example Prompts */}
          <div>
            <p className="text-xs text-gray-400 mb-2">Example Prompts</p>
            <div className="flex flex-wrap gap-2">
              {[
                'A serene mountain landscape at sunset',
                'A futuristic city with flying cars',
                'A cute robot in a garden',
              ].map((example) => (
                <Button
                  key={example}
                  variant="outline"
                  size="sm"
                  onClick={() => copyExample(example)}
                  className="glass-card border-gray-700 text-gray-300 hover:text-white text-xs"
                >
                  {example}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test API Card */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-white">Test the API</CardTitle>
          <CardDescription className="text-gray-300">
            Enter a prompt and generate an image using the API
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Prompt Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-100">Prompt</label>
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your prompt here..."
              className="glass-input text-gray-200 placeholder-gray-500"
              disabled={loading}
              onKeyDown={(e) => e.key === 'Enter' && !loading && handleGenerate()}
            />
            <p className="text-xs text-gray-400">
              {prompt.length}/2000 characters
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Generate Image
                </>
              )}
            </Button>
            <Button
              onClick={handleCopyCurl}
              variant="outline"
              disabled={!prompt.trim()}
              className="glass-card border-gray-700 text-gray-300 hover:text-white"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-400">Error</p>
                  <p className="text-sm text-red-300 mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Success Stats */}
          {requestTime && !error && (
            <div className="flex items-center gap-2 text-sm text-green-400">
              <CheckCircle className="h-4 w-4" />
              <span>Generated in {requestTime}ms</span>
              <Clock className="h-4 w-4 ml-2" />
              <span>{(requestTime / 1000).toFixed(2)}s</span>
            </div>
          )}

          {/* Generated Image Display */}
          {generatedImage && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-100">Generated Image</p>
                <Button
                  onClick={handleDownloadImage}
                  variant="outline"
                  size="sm"
                  className="glass-card border-gray-700 text-gray-300 hover:text-white"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
              <div className="relative rounded-lg overflow-hidden border border-gray-700">
                <img
                  src={generatedImage}
                  alt="Generated image"
                  className="w-full h-auto"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
