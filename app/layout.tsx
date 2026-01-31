import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Persona.cv | Your Living Identity',
  description: 'A professional AI Agent that represents your digital identity with live GitHub data and voice cloning.',
  keywords: ['AI', 'Digital Twin', 'GitHub', 'Voice Clone', 'Personal Brand', 'CV'],
  authors: [{ name: 'Persona.cv' }],
  openGraph: {
    title: 'Persona.cv | Your Living Identity',
    description: 'Meet my AI Digital Twin - ask about my projects, skills, and experience.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-slate-950 text-white`}>
        {children}
      </body>
    </html>
  );
}
