import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Leafline — One monstera, grown well.', description: 'One monstera, grown well.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
