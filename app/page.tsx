import ChatInterface from '@/components/ChatInterface';
import { Github, Linkedin, Mail, Globe } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">Persona.cv</h1>
              <p className="text-slate-500 text-xs">Living Identity</p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            <a
              href="#"
              className="text-slate-400 hover:text-white transition-colors"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-white transition-colors"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-white transition-colors"
              title="Website"
            >
              <Globe className="w-5 h-5" />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Chat Area */}
      <div className="flex-1 max-w-4xl w-full mx-auto flex flex-col">
        <ChatInterface />
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-4">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between text-sm">
          <p className="text-slate-500">
            Powered by{' '}
            <span className="text-cyan-400">ElevenLabs</span> +{' '}
            <span className="text-cyan-400">LeanMCP</span> +{' '}
            <span className="text-cyan-400">AI/ML API</span>
          </p>
          <p className="text-slate-600">
            Built for AI Vibe Coding Hackathon 2026
          </p>
        </div>
      </footer>
    </main>
  );
}
