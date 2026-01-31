// API Configuration for Persona.cv
// Manages all external API keys and settings

export const config = {
  // AI/ML API (OpenAI-compatible endpoint)
  aiml: {
    apiKey: process.env.AIML_API_KEY || '',
    baseUrl: process.env.AIML_API_BASE_URL || 'https://api.aimlapi.com/v1',
    model: 'gpt-4o', // or any model available via AI/ML API
  },

  // ElevenLabs TTS Configuration
  elevenlabs: {
    apiKey: process.env.ELEVENLABS_API_KEY || '',
    voiceId: process.env.ELEVENLABS_VOICE_ID || '',
    modelId: 'eleven_multilingual_v2',
    outputFormat: 'mp3_44100_128',
  },

  // GitHub Configuration for LeanMCP
  github: {
    token: process.env.GITHUB_TOKEN || '',
    username: process.env.GITHUB_USERNAME || '',
    apiUrl: 'https://api.github.com',
  },

  // Persona Configuration
  persona: {
    name: process.env.PERSONA_NAME || 'Digital Twin',
    title: process.env.PERSONA_TITLE || 'Software Engineer',
    location: process.env.PERSONA_LOCATION || 'Remote',
  },
} as const;

// Validation helper
export function validateConfig(): { valid: boolean; missing: string[] } {
  const missing: string[] = [];

  if (!config.aiml.apiKey) missing.push('AIML_API_KEY');
  if (!config.elevenlabs.apiKey) missing.push('ELEVENLABS_API_KEY');
  if (!config.elevenlabs.voiceId) missing.push('ELEVENLABS_VOICE_ID');
  if (!config.github.token) missing.push('GITHUB_TOKEN');
  if (!config.github.username) missing.push('GITHUB_USERNAME');

  return { valid: missing.length === 0, missing };
}

export type Config = typeof config;
