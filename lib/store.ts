'use client'; import {DemoState} from './types';
export const defaultState:DemoState={role:'viewer',userName:'Amina Wanjiku',watchlist:['mtaa-stories'],purchased:[],progress:{},transactions:[],creatorSubmissions:[],tickets:[]};
const KEY='mwangaza-demo-state';
export function loadState():DemoState{if(typeof window==='undefined')return defaultState;try{return {...defaultState,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return defaultState}}
export function saveState(s:DemoState){localStorage.setItem(KEY,JSON.stringify(s));}
