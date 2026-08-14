import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { Footer, Navigation } from '@/components/site-chrome';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
export const metadata: Metadata = { title: 'VitaLens — Creative Visual Studio', description: 'Premium graphic design, photo editing, and video editing for modern brands.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${inter.variable} ${manrope.variable}`}><body><Navigation />{children}<Footer /></body></html>; }
