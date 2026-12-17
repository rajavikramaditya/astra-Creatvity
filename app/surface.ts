import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function surface(canvas:HTMLCanvasElement){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setSize(750,750,false);
 renderer.setClearColor(0x39100f,1);
 const scene=new T.Scene(), cam=new T.PerspectiveCamera(33,1,.1,50);
 scene.add(new T.HemisphereLight(0xffeede,0x9d3931,1.55));
 const key=new T.DirectionalLight(0xffeeda,2.5);
 key.position.set(-3,6,4);scene.add(key);
 const rim=new T.DirectionalLight(0xffb08f,3);rim.position.set(4,2,-3);scene.add(rim);
 const tile=new RoundedBoxGeometry(1.09,.32,.94,4,.14);
 const sphere=new T.SphereGeometry(1,48,32);
 const colors=[0xd78257,0xc56644,0xa04835,0x89312b].map(color=>new T.MeshStandardMaterial({color,roughness:.52}));
 for(let j=0;j<4;j++)for(let i=-4;i<=4;i++)for(let k=-3;k<=2;k++){
   const cell=new T.Mesh(tile,colors[j]);
   cell.position.set(i*1.08+((k+j)%2)*.4,-.2-j*.32+.03*Math.cos(i+k),k*.94);
   scene.add(cell);
 }
 const beads=Array.from({length:32},(_,i)=>{
   const o=new T.Mesh(sphere,new T.MeshPhysicalMaterial({color:i%3?0xffedd3:0x6d3017,roughness:.13,clearcoat:1,transparent:true,opacity:i%3?.52:1}));
   scene.add(o);return o
 });
 const film=new T.Mesh(sphere,new T.MeshPhysicalMaterial({transparent:true,clearcoat:1,roughness:.19}));
 scene.add(film);
 return {render({amount:t,step}:{amount:number;step:number}){
  cam.position.set(1.4-t*2,2.9-t,8);cam.lookAt(0,.08,0);
  beads.forEach((o,i)=>{
    o.visible=step===0;
    const lift=Math.max(0,t-.32)*1.48;
    o.position.set(1.97*Math.sin(i*7)+lift**2*5,.08+lift*(.8+i%4*.38),1.55*Math.cos(i*5));
    o.scale.setScalar(i%3?.22*Math.min(1,3*t):.105);
  });
  film.visible=step!==0;
  film.material.color.set(step===1?0xffbf59:0xfff3e0);
  film.material.opacity=(step===1?.81:.99)-t*(step===1?.53:.2);
  const spread=Math.max(0,(t-.25)/.75);
  film.scale.set(.39+spread*3,.41-spread*(step===1?.36:.27),.39+spread*2.4);
  film.position.y=film.scale.y*.55+1.25*Math.max(0,1-4*t)**2;
  renderer.render(scene,cam);canvas.style.opacity="1";
 },dispose(){scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}});renderer.dispose()}}
}
