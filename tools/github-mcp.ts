// LeanMCP Tool: GitHub Activity Fetcher
// This creates an MCP-compatible tool that fetches live GitHub data

import { config } from '@/config/api';

export interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  url: string;
}

export interface GitHubEvent {
  type: string;
  repo: string;
  createdAt: string;
  action?: string;
  payload?: Record<string, unknown>;
}

export interface GitHubActivity {
  user: {
    login: string;
    name: string | null;
    bio: string | null;
    publicRepos: number;
    followers: number;
    following: number;
  };
  recentRepos: GitHubRepo[];
  recentEvents: GitHubEvent[];
  summary: string;
}

// MCP Tool Definition for "check_github_activity"
export const githubActivityTool = {
  name: 'check_github_activity',
  description: 'Fetches the latest GitHub activity including recent repositories, commits, and events. Use this when asked about recent work, projects, or coding activity.',
  parameters: {
    type: 'object' as const,
    properties: {
      username: {
        type: 'string',
        description: 'GitHub username to fetch activity for. Defaults to the configured user.',
      },
    },
    required: [],
  },
};

// Fetch user profile
async function fetchUserProfile(username: string, token: string) {
  const response = await fetch(`${config.github.apiUrl}/users/${username}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'Persona-CV',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch user profile: ${response.statusText}`);
  }

  return response.json();
}

// Fetch recent repositories
async function fetchRecentRepos(username: string, token: string): Promise<GitHubRepo[]> {
  const response = await fetch(
    `${config.github.apiUrl}/users/${username}/repos?sort=updated&per_page=5`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'User-Agent': 'Persona-CV',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch repos: ${response.statusText}`);
  }

  const repos = await response.json();
  return repos.map((repo: Record<string, unknown>) => ({
    name: repo.name,
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.updated_at,
    url: repo.html_url,
  }));
}

// Fetch recent events
async function fetchRecentEvents(username: string, token: string): Promise<GitHubEvent[]> {
  const response = await fetch(
    `${config.github.apiUrl}/users/${username}/events?per_page=10`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'User-Agent': 'Persona-CV',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch events: ${response.statusText}`);
  }

  const events = await response.json();
  return events.map((event: Record<string, unknown>) => ({
    type: event.type,
    repo: (event.repo as Record<string, unknown>)?.name || 'unknown',
    createdAt: event.created_at,
    payload: event.payload,
  }));
}

// Generate human-readable summary
function generateSummary(
  repos: GitHubRepo[],
  events: GitHubEvent[],
  username: string
): string {
  const repoSummary = repos.length > 0
    ? `Recently updated repositories: ${repos.map(r => `${r.name}${r.language ? ` (${r.language})` : ''}`).join(', ')}.`
    : 'No recent repository updates.';

  const eventTypes = events.reduce((acc, e) => {
    acc[e.type] = (acc[e.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const eventSummary = Object.entries(eventTypes)
    .map(([type, count]) => `${count} ${type.replace('Event', '').toLowerCase()} event${count > 1 ? 's' : ''}`)
    .join(', ');

  return `GitHub activity for ${username}: ${repoSummary} Recent activity includes ${eventSummary || 'no recent events'}.`;
}

// Main tool execution function
export async function executeGitHubActivityTool(
  args: { username?: string } = {}
): Promise<GitHubActivity> {
  const username = args.username || config.github.username;
  const token = config.github.token;

  if (!token) {
    throw new Error('GitHub token not configured');
  }

  if (!username) {
    throw new Error('GitHub username not configured');
  }

  try {
    const [profile, recentRepos, recentEvents] = await Promise.all([
      fetchUserProfile(username, token),
      fetchRecentRepos(username, token),
      fetchRecentEvents(username, token),
    ]);

    const summary = generateSummary(recentRepos, recentEvents, username);

    return {
      user: {
        login: profile.login,
        name: profile.name,
        bio: profile.bio,
        publicRepos: profile.public_repos,
        followers: profile.followers,
        following: profile.following,
      },
      recentRepos,
      recentEvents,
      summary,
    };
  } catch (error) {
    console.error('GitHub MCP tool error:', error);
    throw error;
  }
}

// Tool result formatter for LLM consumption
export function formatToolResult(activity: GitHubActivity): string {
  const { user, recentRepos, recentEvents, summary } = activity;

  let result = `## GitHub Activity Report\n\n`;
  result += `**User:** ${user.name || user.login} (@${user.login})\n`;
  result += `**Bio:** ${user.bio || 'No bio'}\n`;
  result += `**Stats:** ${user.publicRepos} repos, ${user.followers} followers\n\n`;

  result += `### Recent Repositories\n`;
  for (const repo of recentRepos) {
    result += `- **${repo.name}**: ${repo.description || 'No description'} `;
    result += `(${repo.language || 'Unknown'}, ⭐ ${repo.stars})\n`;
  }

  result += `\n### Recent Activity\n`;
  for (const event of recentEvents.slice(0, 5)) {
    const date = new Date(event.createdAt).toLocaleDateString();
    result += `- ${event.type.replace('Event', '')} on ${event.repo} (${date})\n`;
  }

  result += `\n### Summary\n${summary}`;

  return result;
}
