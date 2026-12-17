import {Lab} from "../rituals";
import Link from "next/link";
export const metadata={title:"Skin Science"};
export default function Page(){return <><Lab/><div className="intro"><h2>The outer <em>layer.</em></h2><p>The rounded shapes represent flattened cells in the outermost layer of skin. Lipids between them help keep water in. The model exaggerates scale so you can see what happens at the surface.</p><Link className="under" href="/ingredients">Explore ingredient roles →</Link></div></>}
