import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ChatterVerse',
  description: 'A multi-user chat system built with Next.js and Socket.io',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased h-full">{children}</body>
    </html>
  );
}
