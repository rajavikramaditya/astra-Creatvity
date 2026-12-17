"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {products,path,money} from "./data";
import {Arrow} from "./shop";
import {Viewer} from "./viewer";
const order=[products[1],products[0],products[2]];
const stages=["Cleanse","Press","Seal"];
const notes=[
 ["Work the gel into a light lather between wet palms.","As you massage, surfactants help loosen surface oil and dirt.","Rinse with water to carry the lather away. Pat dry."],
 ["Place a few drops on your fingertips.","Press gently across the cheeks. The liquid spreads into a thin layer.","Let the wet sheen settle before applying cream."],
 ["Take a small amount of cream with clean fingertips.","Smooth it across your cheeks and neck as the last evening step.","A moisturising film can slow water loss at the surface."]
];
export function Ritual({only}:{only?:string}){
 return <div id="ritual">{order.map((p,i)=>only&&only!==p.id?null:<section className={'chapter step'+i} key={i}>
 <div className="frame">
 <div className="study"><img src={'/macro'+i+'.webp'} alt={['Cleansing foam','Serum pipette','Whipped cream'][i]}/><Viewer product={p} hero/></div>
 <div className="direction"><small>0{i+1} &nbsp; / &nbsp; {i===2?'Evening':'Morning + evening'}</small>
 <h2>{stages[i]}<em>.</em></h2><h3>{p.name}</h3><small>{p.type} · {p.size}</small>
 <p>{p.ritual}</p>
 <Link className="under" href={only?'/science#'+p.id:path(p)}>{only?'See how it works':'Shop '+p.name+' · '+money(p.price)} <Arrow/></Link>
 </div></div></section>)}</div>
}
export function Lab(){
 const [step,set]=useState(0),[t,seek]=useState(50);
 const holder=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const el=holder.current!;
   const sync=()=>{const i=order.findIndex(p=>p.id===location.hash.slice(1));if(i>=0)set(i)};
   sync();window.addEventListener('hashchange',sync);
   const track=()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const r=el.getBoundingClientRect();
    if(r.top<=0 && r.bottom>=innerHeight)seek(Math.round(-100*r.top/(r.height-innerHeight)));
   };
   window.addEventListener('scroll',track);
   return ()=>{window.removeEventListener('scroll',track);window.removeEventListener('hashchange',sync)}
 },[]);
 return <div className="lab" ref={holder}>
 {order.map(p=><span id={p.id} key={p.id}/>)}
 <div className="bench">
 <div className="micro"><img src="/face.webp" alt="Serum on the cheek in warm light"/>
 <Surface step={step} amount={t/100}/></div>
 <div className="lesson"><small>Skin science &nbsp; / &nbsp; Surface model</small>
 <h2>On your <em>skin.</em></h2>
 <div className="filters">{stages.map((v,i)=><button key={i} aria-pressed={i===step} onClick={()=>{set(i);seek(0)}}>{v}</button>)}</div>
 <p aria-live="polite">{notes[step][Math.min(2,Math.floor(t*.03))]}</p>
 <input aria-label="Application progress" type="range" value={t} onChange={e=>seek(+e.target.value)}/>
 <div className="ends"><small>Apply</small><small>Drag to explore</small><small>{step?'Finish':'Rinse'}</small></div>
 <div className="note">Illustration of texture and surface action. Individual results vary.</div>
 <Link href={path(order[step])} className="under">Explore {order[step].name}<Arrow/></Link></div>
 </div></div>
}
function Surface({step,amount}:{step:number;amount:number}){
 const ref=useRef<HTMLCanvasElement>(null), state=useRef({step,amount});
 const draw=useRef(()=>{});
 useEffect(()=>{state.current={step,amount};draw.current()},[step,amount]);
 useEffect(()=>{
 let active=true,stop=()=>{};
 const el=ref.current!;
 import('./surface').then(({surface})=>{
 if(!active||!el.getContext('webgl2',{alpha:true,antialias:true}))return;
 const scene=surface(el);
 draw.current=()=>scene.render(state.current);
 draw.current();stop=scene.dispose;
 }).catch(()=>{});
 return ()=>{active=false;stop()}
 },[]);
 return <div className="lens"><img src={'/macro'+step+'.webp'} alt="" style={{scale:String(1+amount*.3)}}/><canvas ref={ref} aria-label="Outer skin cells with a layer of product"/></div>
}
