import{kvGet as h,kvPut as d}from"./history-DlWBj2BK.js";import{c as $}from"./thumbtext-CVfTQ2RZ.js";import{aG as y,aH as v,r as c}from"./ai-errors-4I28rKd5.js";const l="vb-series";async function b(){return(await h("cache",l).catch(()=>{})??[]).slice()}async function j(e){await d("cache",l,e)}function k(e,n){return{id:`sr${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}`,name:e.trim().slice(0,80)||"My Series",parts:n?[n]:[],notes:"",createdAt:Date.now()}}function M(e,n){for(const t of e){const s=t.parts.indexOf(n);if(s>=0)return{series:t,part:s+1}}return null}function x(e,n,t){const s=e.parts.slice(),[o]=s.splice(n,1);return s.splice(Math.max(0,Math.min(s.length,t)),0,o),{...e,parts:s}}function p(e){return e.replace(/\r\n?/g,`
`).split(`
`).slice(c(e).bodyStart).join(`
`)}function g(e,n=4){const t=$(p(e)).filter(r=>!y(r,99,100)&&r.split(/\s+/).length>=4&&r.split(/\s+/).length<=28&&!/["“”]/.test(r));if(!t.length)return[];const s=v(t.map((r,i)=>({text:r,start:i+3,end:i+4}))),o=[];for(let r=0;r<n;r++){const i=Math.floor(t.length*r/n),u=Math.max(i+1,Math.floor(t.length*(r+1)/n)),a=s.slice(i,u).sort((f,m)=>m.score-f.score)[0];a&&!o.includes(a.index)&&o.push(a.index)}return o.sort((r,i)=>r-i).map(r=>t[r])}function O(e,n,t,s="en"){const o=g(n);return s==="hi"?["# पिछले भाग में","",`${e}, भाग ${t-1} में...`,"",o.join(" "),"",`अब, भाग ${t}।`].join(`
`):["# Previously On","",`Previously on ${e}...`,"",o.join(" "),"",`Now, Part ${t}.`].join(`
`)}function D(e,n,t){return`Write a spoken "Previously on" recap of 60 to 90 words for part ${t} of the narrated series "${e}". Use only events from the previous part below, in order, present tense, no spoilers beyond it, no headings. Return JSON only: {"text":string}. Previous part: ${p(n).slice(-9e3)}`}function N(e,n){const t=e.replace(/\r\n?/g,`
`).split(`
`),s=c(e).bodyStart,o=t.slice(s).join(`
`).replace(/^\s*#\s*(Previously On|पिछले भाग में)[\s\S]*?(?=\n#\s|$)/i,"").replace(/^\n+/,"");return[...t.slice(0,s),...s?[""]:[],n.trim(),"",o].join(`
`).replace(/\n{3,}/g,`

`)}function A(e,n,t=""){const s=n.map((r,i)=>`Part ${i+1}: ${r.title}`).join(`
`),o=e.notes.trim()?e.notes.trim().split(`
`)[0].slice(0,200):`The complete ${e.name} series, told in ${n.length} parts.`;return`${e.name}${t?` | ${t}`:""}

${o}

${s}

Watch in order from Part 1. New parts are added to this playlist as they come out.

Narration made with an AI voice.`.slice(0,5e3)}export{M as a,O as b,g as k,b as l,x as m,k as n,A as p,D as r,j as s,N as w};
