'use client';

import { useState } from 'react';
import { Github, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export function GitHubPushButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; steps: string[] } | null>(null);

  // Form state
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'existing' | 'create'>('existing');

  // Existing repo mode
  const [repoUrl, setRepoUrl] = useState('');
  const [existingToken, setExistingToken] = useState('');

  // Create repo mode
  const [username, setUsername] = useState('');
  const [repoName, setRepoName] = useState('');
  const [githubToken, setGithubToken] = useState('');
  const [privateRepo, setPrivateRepo] = useState(false);

  const handlePush = async () => {
    setIsLoading(true);
    setResult(null);

    try {
      const payload: any = { password };

      if (mode === 'existing') {
        payload.repoUrl = repoUrl;
        payload.githubToken = existingToken || undefined;
      } else {
        payload.createRepo = true;
        payload.username = username;
        payload.repoName = repoName;
        payload.githubToken = githubToken;
        payload.private = privateRepo;
      }

      const response = await fetch('/api/github-push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setResult({ success: true, message: data.message, steps: data.steps });
        toast.success('Code pushed to GitHub successfully!');
        setIsOpen(false);
        resetForm();
      } else {
        setResult({ success: false, message: data.error || 'Failed to push', steps: data.steps || [] });
        toast.error(data.error || 'Failed to push to GitHub');
      }
    } catch (error: any) {
      setResult({
        success: false,
        message: error.message || 'Network error occurred',
        steps: [],
      });
      toast.error('Failed to push to GitHub');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setPassword('');
    setRepoUrl('');
    setExistingToken('');
    setUsername('');
    setRepoName('');
    setGithubToken('');
    setResult(null);
  };

  const isFormValid = () => {
    if (!password) return false;

    if (mode === 'existing') {
      return repoUrl.length > 0;
    } else {
      return username.length > 0 && repoName.length > 0 && githubToken.length > 0;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 border-purple-500/50 hover:border-purple-500 hover:bg-purple-500/10"
        >
          <Github className="h-4 w-4" />
          Push to GitHub
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] glass-card border-purple-500/30">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Github className="h-5 w-5 text-purple-400" />
            Push Code to GitHub
          </DialogTitle>
          <DialogDescription>
            Push your AI Image Studio code to a GitHub repository
          </DialogDescription>
        </DialogHeader>

        <Tabs value={mode} onValueChange={(v) => setMode(v as 'existing' | 'create')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="existing">Existing Repository</TabsTrigger>
            <TabsTrigger value="create">Create New Repository</TabsTrigger>
          </TabsList>

          <TabsContent value="existing" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password to continue"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500">Required to authorize the push operation</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="repoUrl">Repository URL *</Label>
              <Input
                id="repoUrl"
                type="url"
                placeholder="https://github.com/username/repo-name.git"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="existingToken">GitHub Personal Access Token (Optional)</Label>
              <Input
                id="existingToken"
                type="password"
                placeholder="ghp_xxxxxxxxxxxx"
                value={existingToken}
                onChange={(e) => setExistingToken(e.target.value)}
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500">
                Required for private repositories. Create one at GitHub Settings → Developer Settings → Personal Access Tokens
              </p>
            </div>
          </TabsContent>

          <TabsContent value="create" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="password-create">Password *</Label>
              <Input
                id="password-create"
                type="password"
                placeholder="Enter password to continue"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500">Required to authorize the push operation</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">GitHub Username *</Label>
              <Input
                id="username"
                type="text"
                placeholder="your-github-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="repoName">Repository Name *</Label>
              <Input
                id="repoName"
                type="text"
                placeholder="ai-image-studio"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="githubToken">GitHub Personal Access Token *</Label>
              <Input
                id="githubToken"
                type="password"
                placeholder="ghp_xxxxxxxxxxxx"
                value={githubToken}
                onChange={(e) => setGithubToken(e.target.value)}
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500">
                Required to create a new repository. Go to GitHub Settings → Developer Settings → Personal Access Tokens → Generate new token (select 'repo' scope)
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="private"
                checked={privateRepo}
                onCheckedChange={setPrivateRepo}
                disabled={isLoading}
              />
              <Label htmlFor="private" className="cursor-pointer">
                Make repository private
              </Label>
            </div>
          </TabsContent>
        </Tabs>

        {result && !result.success && (
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-red-200">{result.message}</p>
                {result.steps.length > 0 && (
                  <ul className="mt-2 text-sm text-red-300/70 space-y-1">
                    {result.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-red-400">•</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              setIsOpen(false);
              resetForm();
            }}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handlePush}
            disabled={isLoading || !isFormValid()}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Pushing...
              </>
            ) : (
              <>
                <Github className="mr-2 h-4 w-4" />
                Push to GitHub
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
