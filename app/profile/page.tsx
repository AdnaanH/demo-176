'use client';
import {useEffect,useState} from 'react';
import {Check,MonitorSmartphone,Download} from 'lucide-react';
import {useDemo} from '../ui';
export default function Profile(){
 const {state,setState}=useDemo();const [name,setName]=useState(state.userName);const [saved,setSaved]=useState(false);
 useEffect(()=>setName(state.userName),[state.userName]);
 function save(){const value=name.trim();if(!value)return;setState(s=>({...s,userName:value}));setSaved(true)}
 return <div className="mx-auto max-w-3xl px-5 pb-28 pt-10 sm:pt-12"><p className="text-xs font-bold uppercase tracking-[.22em] text-gold">Account</p><h1 className="mt-3 text-3xl font-bold sm:text-4xl">Your profile</h1><section className="mt-8 rounded-2xl border border-white/10 bg-panel p-5 sm:p-6"><h2 className="text-lg font-bold">Demo profile</h2><p className="mt-1 text-sm text-slate-400">Your display name is saved in this browser.</p><label className="mt-5 block text-sm text-slate-300">Display name<input value={name} onChange={e=>{setName(e.target.value);setSaved(false)}} maxLength={80} className="mt-2 w-full rounded-lg border border-white/15 bg-ink px-4 py-3 text-base text-white"/></label><button onClick={save} disabled={!name.trim()} className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gold px-5 text-sm font-bold text-ink disabled:opacity-50">{saved?<><Check size={17}/> Saved</>:'Save name'}</button></section>
 <section className="mt-5 rounded-2xl border border-white/10 bg-panel p-5 sm:p-6"><div className="flex items-center gap-3"><MonitorSmartphone className="text-gold"/><h2 className="text-lg font-bold">Access on this browser</h2></div><p className="mt-3 text-sm leading-6 text-slate-400">Demo purchases and tickets stay in this browser. Sharing a link does not transfer access, and clearing browser data removes it. This is a simulation, not secure device locking.</p></section>
 <section className="mt-5 rounded-2xl border border-white/10 bg-panel p-5 sm:p-6"><div className="flex items-center gap-3"><Download className="text-gold"/><h2 className="text-lg font-bold">Install the app</h2></div><p className="mt-3 text-sm leading-6 text-slate-400">Use the Install prompt when available. On iPhone or iPad, open this site in Safari, tap Share, then Add to Home Screen. An internet connection is needed to watch; videos are not stored offline.</p></section></div>
}
