# Persona.cv - Your Living Identity

A professional AI Agent that lives on your .cv domain. It acts as a **Digital Twin**, using LeanMCP to fetch live GitHub data and ElevenLabs to speak in your cloned voice.

Built for the **AI Vibe Coding Hackathon 2026**.

## Features

- **AI Digital Twin**: An intelligent agent that represents your professional identity
- **Live GitHub Integration**: Uses LeanMCP tool calling to fetch real-time GitHub activity
- **Voice Synthesis**: Responses can be played back using your cloned voice via ElevenLabs
- **Futuristic UI**: Clean, modern chat interface built with Next.js and Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + Tailwind CSS + Lucide Icons
- **Backend**: Node.js with AI/ML API (OpenAI-compatible)
- **Live Data**: LeanMCP for GitHub repository data
- **Voice**: ElevenLabs SDK for Text-to-Speech
- **Infrastructure**: Daytona-ready with Docker devcontainer

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/persona-cv.git
cd persona-cv
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and fill in your API keys:

```bash
cp .env.example .env
```

Required keys:

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `AIML_API_KEY` | AI/ML API key | Hackathon dashboard or [AI/ML API](https://api.aimlapi.com) |
| `ELEVENLABS_API_KEY` | ElevenLabs API key | [ElevenLabs Settings](https://elevenlabs.io/app/settings/api-keys) |
| `ELEVENLABS_VOICE_ID` | Your cloned voice ID | ElevenLabs Voices tab (after cloning) |
| `GITHUB_TOKEN` | GitHub Personal Access Token | [GitHub Tokens](https://github.com/settings/tokens) |
| `GITHUB_USERNAME` | Your GitHub username | Your GitHub profile |

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your Digital Twin in action!

## Using with Daytona

This project is configured for Daytona workspaces:

1. Create a new Daytona workspace from this repository
2. Set environment variables in your Daytona workspace settings
3. The devcontainer will automatically install dependencies and start the dev server
4. Access your app via the forwarded port 3000

## How It Works

### Chat Flow

1. User sends a message through the chat interface
2. The AI (via AI/ML API) processes the message with a custom persona prompt
3. If the user asks about recent work/projects, the AI triggers the `check_github_activity` tool
4. The LeanMCP tool fetches live data from GitHub's API
5. The AI incorporates the real data into its response
6. Users can click "Play Audio" to hear the response in the cloned voice

### Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Next.js UI    │────▶│   Chat API       │────▶│   AI/ML API     │
│   (React)       │     │   (Route)        │     │   (LLM)         │
└─────────────────┘     └──────────────────┘     └─────────────────┘
        │                       │                        │
        │                       │                        ▼
        ▼                       │               ┌─────────────────┐
┌─────────────────┐            │               │   LeanMCP Tool  │
│   TTS API       │◀───────────┘               │   (GitHub)      │
│   (ElevenLabs)  │                            └─────────────────┘
└─────────────────┘
```

## Project Structure

```
persona-cv/
├── app/
│   ├── api/
│   │   ├── chat/          # AI chat endpoint
│   │   │   └── route.ts
│   │   └── tts/           # Text-to-speech endpoint
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx           # Main page
├── components/
│   └── ChatInterface.tsx  # Chat UI component
├── config/
│   └── api.ts             # API configuration
├── lib/
│   ├── elevenlabs.ts      # ElevenLabs TTS helper
│   └── persona.ts         # AI persona/system prompt
├── tools/
│   └── github-mcp.ts      # LeanMCP GitHub tool
├── .devcontainer/
│   └── devcontainer.json  # Daytona/Docker config
├── .env.example
├── package.json
└── README.md
```

## Customization

### Modify the Persona

Edit `lib/persona.ts` to customize:
- Name, title, location
- Personality traits
- Response style
- Tool usage behavior

### Add More Tools

Create new tools in `tools/` following the pattern in `github-mcp.ts`:
1. Define the tool schema
2. Implement the execution function
3. Register in `lib/persona.ts`
4. Handle in `app/api/chat/route.ts`

## Hackathon Sponsors

This project uses:
- **ElevenLabs** - Voice synthesis
- **LeanMCP** - Tool infrastructure
- **AI/ML API** - LLM orchestration
- **Daytona** - Development environment
- **HelloCV** - .cv domain identity

## License

MIT License - Built for the AI Vibe Coding Hackathon 2026

---

**Try asking**: "What have you been working on lately?" to see the GitHub integration in action!
