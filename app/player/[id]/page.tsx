'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowLeft} from 'lucide-react';
import Link from 'next/link';
import {useParams,useSearchParams} from 'next/navigation';
import {content} from '../../../lib/data';
import {useDemo} from '../../ui';
export default function Player(){
 const {id}=useParams<{id:string}>(); const params=useSearchParams(); const trailer=params.get('trailer')==='1';
 const c=content.find(x=>x.id===id); const {state,setState}=useDemo(); const video=useRef<HTMLVideoElement>(null); const restored=useRef(false); const [videoError,setVideoError]=useState(false);
 useEffect(()=>{restored.current=false},[id,trailer]);
 if(!c)return <div className="p-8"><h1>Title not found</h1><Link href="/explore" className="text-gold">Explore titles</Link></div>;
 const owned=state.purchased.includes(id);
 function restore(){if(!trailer&&!restored.current&&video.current){if(state.progress[id])video.current.currentTime=state.progress[id];restored.current=true}}
 function save(){if(!trailer&&video.current){const time=Math.floor(video.current.currentTime);setState(s=>s.progress[id]===time?s:{...s,progress:{...s.progress,[id]:time}})}}
 return <div className="min-h-screen bg-black pb-20"><div className="mx-auto max-w-6xl px-5 pt-6"><Link href={`/watch/${c.id}`} className="mb-5 flex items-center gap-2 text-sm text-slate-400"><ArrowLeft size={16}/> Exit player</Link>{!trailer&&!owned?<div className="rounded-xl bg-panel p-8"><p>Unlock this title to watch the demo feature.</p><Link className="mt-4 inline-block text-gold" href={`/watch/${id}`}>View title and checkout</Link></div>:<><div className="aspect-video overflow-hidden rounded-xl bg-panel"><video ref={video} controls playsInline poster={c.backdrop} onLoadedMetadata={restore} onTimeUpdate={save} onError={()=>setVideoError(true)} className="h-full w-full" src="https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4"/></div><div className="mt-5">{videoError&&<p role="alert" className="mb-4 rounded-lg border border-white/10 bg-panel p-4 text-sm leading-6 text-slate-300">The sample video could not load. Check your connection and try refreshing the page.</p>}<p className="text-xs uppercase tracking-widest text-gold">{trailer?'Free demo trailer':'Demo playback'}</p><h1 className="mt-1 text-2xl font-bold">{c.title}</h1><p className="mt-2 text-sm text-slate-400">Sample video used for this demonstration.</p></div></>}</div></div>
}
