import { notFound } from "next/navigation";
import { products } from "../../data";
import Detail from "./detail";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => products.map((p) => ({ slug: p.id }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: products.find((p) => p.id === slug)?.name };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = products.find((p) => p.id === slug);
  if (!p) notFound();
  return <Detail key={p.id} p={p} />;
}
