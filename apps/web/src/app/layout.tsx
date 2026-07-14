import './globals.css';
import { Inter } from 'next/font/google';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { CommandPalette } from '@/components/CommandPalette';
const inter = Inter({ subsets: ['latin'] });
const qc = new QueryClient();
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryClientProvider client={qc}>
          <div className="flex h-screen bg-bg text-slate">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Topbar />
              <main className="flex-1 overflow-y-auto p-6 animate-fade-in">{children}</main>
            </div>
            <CommandPalette />
          </div>
        </QueryClientProvider>
      </body>
    </html>
  );
}