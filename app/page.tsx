"use client";
import Link from "next/link";
import {useState} from "react";
import {Viewer} from "./viewer";
import {Arrow} from "./shop";
import {products,path,money} from "./data";
import {Ritual,Lab} from "./rituals";

export default function Home(){
 const [index,set]=useState(0);
 const p=products[index];
 return <>
 <section className="opening"><div className="hero">
 <Viewer hero product={p} key={p.id}/>
 <div className="lead">
 <small>After All &nbsp; / &nbsp; The skincare collection</small>
 <h1>Beyond<br/>the <em>Surface.</em></h1>
 <Link href={path(p)} className="cta">Shop {p.name} &nbsp; {money(p.price)} <Arrow/></Link>
 </div>
 <div className="base"><a href="#ritual" className="scroll"><Arrow angle={90}/>Scroll through the ritual</a>
 <div className="selector"><Link href={path(p)} aria-live="polite"><small>0{index+1} / 03</small>{p.type}</Link>
 <div className="controls">{[-1,1].map(n=><button key={n} aria-label={n===1?"Next product":"Previous product"} onClick={()=>set((index+n+3)%3)}><Arrow angle={n===1?0:180}/></button>)}</div></div></div>
 </div></section>
 <Ritual/>
 <Lab/>
 <section className="wrap trio"><small>The evening edit</small><h2>All <em>together.</em></h2><div className="shelf">{[1,0,2].map(i=>{const q=products[i];return <Link key={i} href={path(q)}><div className="plate"><img src={'/'+q.id+'.webp'} alt={q.type}/></div><h3>{q.name}</h3><p>{q.size} · {q.type}<span>{money(q.price)}</span></p></Link>})}</div></section>
 <section className="final"><small>After All</small><h2>When the day falls away,<br/><em>you remain.</em></h2><Link className="cta" href="/collection">Shop the collection <Arrow/></Link></section>
 </>
}
