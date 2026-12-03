import './globals.css';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'IMAGE FINDER — Your Memories. Found in Seconds.',description:'Find your event photographs with privacy-first, consent-based photo discovery.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
