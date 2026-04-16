'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Code2, Copy, Check, BookOpen, Zap, Shield, Clock, Server } from 'lucide-react';
import { toast } from 'sonner';

export function ApiDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
    toast.success('Code copied to clipboard');
  };

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://your-website.com';

  const curlExample = `curl -X POST ${baseUrl}/api/generate \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "A beautiful sunset over mountains"}' \\
  --output image.png`;

  const jsExample = `const response = await fetch('${baseUrl}/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    prompt: 'A beautiful sunset over mountains'
  })
});

const imageBlob = await response.blob();
const imageUrl = URL.createObjectURL(imageBlob);

// Display or download the image
const img = document.createElement('img');
img.src = imageUrl;
document.body.appendChild(img);`;

  const pythonExample = `import requests

url = '${baseUrl}/api/generate'
payload = {
    'prompt': 'A beautiful sunset over mountains'
}

response = requests.post(url, json=payload)

if response.status_code == 200:
    # Save the image
    with open('generated_image.png', 'wb') as f:
        f.write(response.content)
    print('Image saved successfully!')
else:
    print(f'Error: {response.status_code}')
    print(response.json())`;

  const nodeExample = `const fs = require('fs');
const fetch = require('node-fetch');

async function generateImage() {
  const response = await fetch('${baseUrl}/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: 'A beautiful sunset over mountains'
    })
  });

  if (response.ok) {
    const buffer = await response.buffer();
    fs.writeFileSync('generated_image.png', buffer);
    console.log('Image saved successfully!');
  } else {
    console.error('Error:', await response.json());
  }
}

generateImage();`;

  const goExample = `package main

import (
    "bytes"
    "encoding/json"
    "fmt"
    "io"
    "net/http"
    "os"
)

func main() {
    url := "${baseUrl}/api/generate"
    payload := map[string]string{
        "prompt": "A beautiful sunset over mountains",
    }
    jsonData, _ := json.Marshal(payload)

    resp, err := http.Post(url, "application/json", bytes.NewBuffer(jsonData))
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    defer resp.Body.Close()

    if resp.StatusCode == http.StatusOK {
        file, _ := os.Create("generated_image.png")
        defer file.Close()
        io.Copy(file, resp.Body)
        fmt.Println("Image saved successfully!")
    } else {
        fmt.Println("Error:", resp.StatusCode)
    }
}`;

  const CodeBlock = ({ code, language, id }: { code: string; language: string; id: string }) => (
    <div className="relative">
      <div className="rounded-lg bg-gray-900/50 border border-gray-700 overflow-hidden">
        <pre className="text-sm text-gray-200 font-mono overflow-x-auto p-4 whitespace-pre break-words">
          <code className="whitespace-pre-wrap break-all">{code}</code>
        </pre>
      </div>
      <Button
        size="sm"
        variant="ghost"
        className="absolute top-2 right-2 bg-gray-800/90 hover:bg-gray-700 text-gray-200"
        onClick={() => copyToClipboard(code, id)}
      >
        {copiedCode === id ? (
          <Check className="h-4 w-4" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* API Overview */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <BookOpen className="h-5 w-5 text-purple-400" />
            API Documentation
          </CardTitle>
          <CardDescription className="text-gray-300">
            Complete guide to using the AI Image Generation API
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-200">
            The AI Image Generation API allows you to generate images from text descriptions using
            advanced AI models. Simply send a POST request with your prompt, and receive a generated
            image in response.
          </p>
        </CardContent>
      </Card>

      {/* API Endpoint */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-white">Endpoint</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700">
            <p className="text-xs text-gray-400 mb-2">POST Endpoint</p>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-green-400 border-green-500/50 text-sm shrink-0">
                POST
              </Badge>
              <code className="text-sm md:text-base text-purple-300 font-mono break-all">{baseUrl}/api/generate</code>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Request Parameters */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-white">Request Parameters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Parameter</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Type</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Required</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-3 px-4">
                    <code className="text-purple-300">prompt</code>
                  </td>
                  <td className="py-3 px-4 text-gray-200">string</td>
                  <td className="py-3 px-4">
                    <Badge variant="outline" className="text-red-400 border-red-500/50">
                      Yes
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-gray-200">
                    The text description for image generation (max 2000 characters)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Response */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-white">Response</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
            <p className="text-sm font-medium text-green-400 mb-2">Success (200)</p>
            <p className="text-sm text-gray-200">
              Returns the generated image as a binary blob (PNG format)
            </p>
          </div>

          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
            <p className="text-sm font-medium text-red-400 mb-2">Error (4xx/5xx)</p>
            <pre className="text-sm text-gray-200 font-mono">
              {'{'}
              <br />
              {'  "error": "Error message",'}
              <br />
              {'  "details": "Detailed error information"'}
              <br />
              {'}'}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* Response Headers */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-white">Response Headers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Header</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-3 px-4">
                    <code className="text-purple-300">Content-Type</code>
                  </td>
                  <td className="py-3 px-4 text-gray-200">image/png</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-3 px-4">
                    <code className="text-purple-300">Content-Length</code>
                  </td>
                  <td className="py-3 px-4 text-gray-200">Size of the image in bytes</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-3 px-4">
                    <code className="text-purple-300">X-Image-Generated-At</code>
                  </td>
                  <td className="py-3 px-4 text-gray-200">ISO timestamp of generation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Code Examples */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Code2 className="h-5 w-5 text-purple-400" />
            Code Examples
          </CardTitle>
          <CardDescription className="text-gray-300">
            Quick start examples in various programming languages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="curl" className="w-full">
            <TabsList className="grid w-full grid-cols-5 gap-1 p-1">
              <TabsTrigger value="curl" className="text-xs px-2 py-2 data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">cURL</TabsTrigger>
              <TabsTrigger value="js" className="text-xs px-2 py-2 data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">JS</TabsTrigger>
              <TabsTrigger value="python" className="text-xs px-2 py-2 data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">Python</TabsTrigger>
              <TabsTrigger value="node" className="text-xs px-2 py-2 data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">Node.js</TabsTrigger>
              <TabsTrigger value="go" className="text-xs px-2 py-2 data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200">Go</TabsTrigger>
            </TabsList>

            <TabsContent value="curl" className="space-y-2 mt-4">
              <CodeBlock code={curlExample} language="bash" id="curl" />
            </TabsContent>

            <TabsContent value="js" className="space-y-2 mt-4">
              <CodeBlock code={jsExample} language="javascript" id="js" />
            </TabsContent>

            <TabsContent value="python" className="space-y-2 mt-4">
              <CodeBlock code={pythonExample} language="python" id="python" />
            </TabsContent>

            <TabsContent value="node" className="space-y-2 mt-4">
              <CodeBlock code={nodeExample} language="javascript" id="node" />
            </TabsContent>

            <TabsContent value="go" className="space-y-2 mt-4">
              <CodeBlock code={goExample} language="go" id="go" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Features & Limits */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-white">Features & Limits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
              <Zap className="h-5 w-5 text-purple-400 mt-0.5" />
              <div>
                <p className="font-medium text-gray-100">Fast Generation</p>
                <p className="text-sm text-gray-400 mt-1">Images generated in ~25 seconds</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
              <Shield className="h-5 w-5 text-purple-400 mt-0.5" />
              <div>
                <p className="font-medium text-gray-100">No Authentication</p>
                <p className="text-sm text-gray-400 mt-1">No API key required</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
              <Clock className="h-5 w-5 text-purple-400 mt-0.5" />
              <div>
                <p className="font-medium text-gray-100">Response Time</p>
                <p className="text-sm text-gray-400 mt-1">Includes generation timestamp</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-800/50 border border-gray-700">
              <Server className="h-5 w-5 text-purple-400 mt-0.5" />
              <div>
                <p className="font-medium text-gray-100">Image Size</p>
                <p className="text-sm text-gray-400 mt-1">1024x1024 pixels (PNG)</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error Codes */}
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-white">Error Codes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-800/50 border border-gray-700">
              <Badge variant="outline" className="text-red-400 border-red-500/50 mt-0.5">
                400
              </Badge>
              <div>
                <p className="font-medium text-gray-100">Bad Request</p>
                <p className="text-sm text-gray-400 mt-1">
                  Missing or invalid prompt, or prompt too long
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-800/50 border border-gray-700">
              <Badge variant="outline" className="text-red-400 border-red-500/50 mt-0.5">
                500
              </Badge>
              <div>
                <p className="font-medium text-gray-100">Internal Server Error</p>
                <p className="text-sm text-gray-400 mt-1">
                  Server error during image generation
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-800/50 border border-gray-700">
              <Badge variant="outline" className="text-red-400 border-red-500/50 mt-0.5">
                502/503/504
              </Badge>
              <div>
                <p className="font-medium text-gray-100">Gateway/Service Unavailable</p>
                <p className="text-sm text-gray-400 mt-1">
                  Temporary server issues, please retry
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
