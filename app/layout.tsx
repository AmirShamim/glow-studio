import type {Metadata} from 'next';
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Glow Studio | Luxury Beauty Experience',
  description: 'Premium luxury beauty salon in Rajouri Garden, New Delhi.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased text-zinc-400 bg-[#050510] selection:bg-pink-500/30 selection:text-pink-200">
        {children}
      </body>
    </html>
  );
}
