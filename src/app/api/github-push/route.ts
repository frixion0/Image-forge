import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const CORRECT_PASSWORD = 'password';

interface PushRequest {
  password: string;
  repoUrl: string;
  githubToken?: string;
  repoName?: string;
  createRepo?: boolean;
  username?: string;
}

function executeCommand(command: string): Promise<{ stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    exec(command, { cwd: '/home/z/my-project' }, (error, stdout, stderr) => {
      if (error) {
        console.error(`Command failed: ${command}`);
        console.error(`Error: ${error.message}`);
        console.error(`Stderr: ${stderr}`);
        reject({ error: error.message, stderr });
      } else {
        resolve({ stdout, stderr });
      }
    });
  });
}

export async function POST(request: Request) {
  try {
    const body: PushRequest = await request.json();
    const { password, repoUrl, githubToken, repoName, createRepo, username } = body;

    // Validate password
    if (password !== CORRECT_PASSWORD) {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      );
    }

    if (!repoUrl && (!githubToken || !repoName || !username)) {
      return NextResponse.json(
        { error: 'Either repoUrl or (githubToken + repoName + username) is required' },
        { status: 400 }
      );
    }

    const steps: string[] = [];
    let finalRepoUrl = repoUrl;

    // Create GitHub repository if requested
    if (createRepo && githubToken && repoName && username) {
      steps.push(`Creating GitHub repository: ${repoName}`);

      const createRepoResponse = await fetch(`https://api.github.com/user/repos`, {
        method: 'POST',
        headers: {
          'Authorization': `token ${githubToken}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: repoName,
          description: 'AI Image Studio - Generate stunning images with AI',
          private: false,
          auto_init: true,
        }),
      });

      if (!createRepoResponse.ok) {
        const errorData = await createRepoResponse.json();
        return NextResponse.json(
          { error: 'Failed to create repository', details: errorData },
          { status: 400 }
        );
      }

      const repoData = await createRepoResponse.json();
      finalRepoUrl = repoData.clone_url;
      steps.push(`Repository created: ${finalRepoUrl}`);
    }

    // Initialize git if not already initialized
    try {
      await executeCommand('git status');
      steps.push('Git repository already initialized');
    } catch {
      await executeCommand('git init');
      steps.push('Git repository initialized');
    }

    // Configure git user if not set
    try {
      await executeCommand('git config user.name');
      steps.push('Git user already configured');
    } catch {
      await executeCommand('git config user.name "AI Image Studio"');
      await executeCommand('git config user.email "ai-studio@example.com"');
      steps.push('Git user configured');
    }

    // Add all files
    try {
      const { stdout, stderr } = await executeCommand('git add .');
      steps.push('Files staged for commit');
    } catch (error: any) {
      steps.push(`Warning staging files: ${error.stderr || error.message}`);
    }

    // Create commit
    try {
      const commitMessage = `Update AI Image Studio - ${new Date().toISOString()}`;
      await executeCommand(`git commit -m "${commitMessage}"`);
      steps.push('Changes committed');
    } catch (error: any) {
      const errorMsg = error.stderr || error.message;
      if (errorMsg.includes('nothing to commit')) {
        steps.push('No changes to commit');
      } else {
        steps.push(`Warning committing: ${errorMsg}`);
      }
    }

    // Check if remote exists
    try {
      const { stdout } = await executeCommand('git remote get-url origin');
      if (stdout.trim() !== finalRepoUrl) {
        await executeCommand(`git remote set-url origin ${finalRepoUrl}`);
        steps.push('Remote URL updated');
      } else {
        steps.push('Remote already configured');
      }
    } catch {
      await executeCommand(`git remote add origin ${finalRepoUrl}`);
      steps.push('Remote repository added');
    }

    // Get current branch
    const { stdout: branchOutput } = await executeCommand('git rev-parse --abbrev-ref HEAD');
    const currentBranch = branchOutput.trim() || 'main';

    // Push to GitHub
    try {
      // Use git credential helper for authentication
      if (finalRepoUrl.includes('https://') && githubToken) {
        const authUrl = finalRepoUrl.replace('https://', `https://${username}:${githubToken}@`);
        await executeCommand(`git push -u ${authUrl} ${currentBranch} --force`);
      } else {
        await executeCommand(`git push -u origin ${currentBranch} --force`);
      }
      steps.push(`Successfully pushed to ${finalRepoUrl}`);
    } catch (error: any) {
      const errorMsg = error.stderr || error.message;
      steps.push(`Push failed: ${errorMsg}`);
      return NextResponse.json(
        { error: 'Failed to push to GitHub', details: errorMsg, steps },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Code successfully pushed to GitHub!',
      repository: finalRepoUrl,
      steps,
    });
  } catch (error: any) {
    console.error('GitHub push error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}
