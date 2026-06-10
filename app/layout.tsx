import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Website',
  description: 'Built with Next.js and Tailwind',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <h1 className="text-3xl font-bold text-center py-8">
          My Website
        </h1>
        {children}
      </body>
    </html>
  );
}