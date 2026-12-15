import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { regions, treks, whatsappHref } from "@/lib/trails";

export function generateStaticParams() {
  return treks.map((trek) => ({ region: trek.regionSlug, trek: trek.slug }));
}

export default async function TrekDetailsPage({ params }: { params: Promise<{ region: string; trek: string }> }) {
  const { region: regionSlug, trek: trekSlug } = await params;
  const trek = treks.find((item) => item.regionSlug === regionSlug && item.slug === trekSlug);
  const region = regions.find((item) => item.slug === regionSlug);

  if (!trek || !region) notFound();

  return (
    <main className="min-h-screen bg-[#080d0b] pb-24 pt-32 text-white">
      <section className="relative min-h-[72vh] overflow-hidden"><Image src={trek.image} alt={trek.name} fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-[#080d0b]/95 via-[#080d0b]/60 to-[#080d0b]/20" /><div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-transparent to-transparent" /><div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-end px-6 py-16 sm:px-10 lg:px-16"><Link href={`/exploretrails/${region.slug}`} className="mb-auto text-sm font-semibold text-emerald-300 hover:text-emerald-200">← Back to {region.name} trails</Link><div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">{region.name} · {trek.detail}</p><h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">{trek.name}</h1><p className="mt-5 text-lg leading-8 text-white/75">{trek.description}</p><div className="mt-8 flex flex-wrap gap-3"><a href={whatsappHref(trek)} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-[#080d0b] transition hover:bg-emerald-300">Book via WhatsApp ↗</a><Link href="/contact" className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-300">Ask a question</Link></div></div></div></section>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-16"><div><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">About this trail</p><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">A route worth making time for.</h2><p className="mt-6 max-w-2xl leading-8 text-white/65">Explore {trek.location} on a thoughtfully planned {trek.durationDays}-day journey through {region.name}. Connect with our team to confirm the best dates, inclusions, guide availability, and what to pack.</p><div className="mt-8 flex flex-wrap gap-3">{trek.keywords.slice(0, 5).map((keyword) => <span key={keyword} className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm capitalize text-white/70">{keyword}</span>)}</div></div><aside className="rounded-3xl border border-emerald-300/20 bg-[#101b15] p-7 sm:p-9"><p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">Ready to go?</p><h2 className="mt-4 text-2xl font-semibold">Plan {trek.name}</h2><p className="mt-4 leading-7 text-white/60">Message us on WhatsApp with your dates and group size. We’ll help you take the next step.</p><a href={whatsappHref(trek)} target="_blank" rel="noreferrer" className="mt-7 inline-flex rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-[#080d0b] transition hover:bg-emerald-300">Book this package ↗</a></aside></section>
    </main>
  );
}
