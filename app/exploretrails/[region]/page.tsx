import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { regions, treks } from "@/lib/trails";

export function generateStaticParams() {
  return regions.map((region) => ({ region: region.slug }));
}

export default async function RegionTrailsPage({ params }: { params: Promise<{ region: string }> }) {
  const { region: regionSlug } = await params;
  const region = regions.find((item) => item.slug === regionSlug);

  if (!region) notFound();

  const regionTreks = treks.filter((trek) => trek.regionSlug === region.slug);

  return (
    <main className="min-h-screen bg-[#080d0b] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Link href="/treks" className="text-sm font-semibold text-emerald-300 hover:text-emerald-200">← Back to Explore Trails</Link>
        <div className="mt-10 max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">{region.country} · Explore trails</p><h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">Treks in {region.name}</h1><p className="mt-6 text-lg leading-8 text-white/65">{region.description} Find the route that fits your time, pace, and idea of a perfect mountain day.</p></div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">{regionTreks.map((trek) => <article key={trek.slug} className="group relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#101b15]"><Image src={trek.image} alt={trek.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-[#080d0b]/40 to-transparent" /><div className="relative flex min-h-[430px] flex-col justify-end p-8 sm:p-10"><p className="text-sm font-medium text-emerald-300">{trek.detail}</p><h2 className="mt-3 text-3xl font-semibold">{trek.name}</h2><p className="mt-2 text-sm text-white/55">{trek.location}</p><p className="mt-4 max-w-lg leading-7 text-white/70">{trek.description}</p><Link href={`/exploretrails/${region.slug}/${trek.slug}`} className="mt-6 w-fit rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#080d0b] transition hover:bg-emerald-300">Know about this ↗</Link></div></article>)}</div>
      </div>
    </main>
  );
}
