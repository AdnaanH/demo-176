import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppShell } from './ui';
import { PwaSetup } from './pwa';
export const metadata: Metadata = { title:'Churchill TV - stories, on your terms', description:'Stories, events and live shows from the Churchill TV team.', manifest:'/manifest.webmanifest', appleWebApp:{capable:true,title:'Churchill TV',statusBarStyle:'black-translucent'}, icons:{apple:'/icons/icon-192.png'} };
export const viewport: Viewport = {themeColor:'#090b10',width:'device-width',initialScale:1,viewportFit:'cover'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><AppShell>{children}<PwaSetup/></AppShell></body></html>}


