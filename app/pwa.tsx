'use client';
import {useEffect,useState} from 'react';
type InstallEvent = Event & {prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>};
export function PwaSetup(){
 const [prompt,setPrompt]=useState<InstallEvent|null>(null); const [dismissed,setDismissed]=useState(false);
 useEffect(()=>{if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});const listener=(event:Event)=>{event.preventDefault();setPrompt(event as InstallEvent)};window.addEventListener('beforeinstallprompt',listener);return ()=>window.removeEventListener('beforeinstallprompt',listener)},[]);
 if(!prompt||dismissed)return null;
 return <div className="fixed bottom-24 left-4 right-4 z-30 mx-auto flex max-w-md items-center gap-3 rounded-xl border border-white/15 bg-panel p-4 shadow-2xl lg:bottom-5 lg:left-auto lg:right-5"><div className="min-w-0 flex-1"><p className="text-sm font-bold">Install Churchill TV</p><p className="mt-1 text-xs text-slate-400">Add the demo to your home screen.</p></div><button className="rounded-lg bg-gold px-4 py-2 text-sm font-bold text-ink" onClick={async()=>{await prompt.prompt();await prompt.userChoice;setPrompt(null)}}>Install</button><button aria-label="Dismiss install prompt" className="p-2 text-slate-400" onClick={()=>setDismissed(true)}>×</button></div>
}
