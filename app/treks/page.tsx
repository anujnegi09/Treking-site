"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { regions, treks, type Trek, whatsappHref } from "@/lib/trails";

function getAiRecommendations(request: string) {
  const words = request.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const requestedDays = words.find((word) => /^\d+$/.test(word));

  return treks
    .map((trek) => {
      const searchText = `${trek.name} ${trek.region} ${trek.country} ${trek.location} ${trek.keywords.join(" ")}`.toLowerCase();
      const keywordScore = words.reduce((score, word) => score + (searchText.includes(word) ? 2 : 0), 0);
      const durationScore = requestedDays ? Math.max(0, 4 - Math.abs(trek.durationDays - Number(requestedDays))) : 0;
      return { trek, score: keywordScore + durationScore };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ trek }) => trek);
}

export default function TreksPage() {
  const [query, setQuery] = useState("");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResults, setAiResults] = useState<Trek[]>([]);
  const [hasAskedAi, setHasAskedAi] = useState(false);

  const visibleTreks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return treks.filter((trek) => {
      const searchableText = `${trek.name} ${trek.location} ${trek.region} ${trek.country}`.toLowerCase();
      return !normalizedQuery || searchableText.includes(normalizedQuery);
    });
  }, [query]);

  const handleAiSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasAskedAi(true);
    setAiResults(getAiRecommendations(aiQuery));
  };

  return (
    <main className="min-h-screen bg-[#080d0b] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Explore trails</p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">Start with a place. Leave with a story.</h1>
          <p className="mt-6 text-lg leading-8 text-white/65">Choose a region to see its trails, search the catalogue, or tell our trail planner what kind of journey you want.</p>
        </div>

        <section className="mt-12 rounded-[2rem] border border-emerald-300/20 bg-gradient-to-br from-emerald-950/80 via-[#101b15] to-[#101b15] p-6 sm:p-9" aria-labelledby="ai-planner-heading">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Plan with Trailcrew AI</p><h2 id="ai-planner-heading" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Not sure where to go?</h2><p className="mt-4 leading-7 text-white/65">Describe your days, destination, views, and pace. We’ll match you with trails in our catalogue.</p></div>
            <form onSubmit={handleAiSearch}><label htmlFor="ai-query" className="sr-only">Ask for a trek recommendation</label><textarea id="ai-query" value={aiQuery} onChange={(event) => setAiQuery(event.target.value)} placeholder="Try: Uttarakhand long trek for 3 days with Himalayan views, forest trails, sunrise and sunset" className="min-h-32 w-full resize-y rounded-2xl border border-white/15 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-white/35 focus:border-emerald-300/70" /><div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs leading-5 text-white/45">This planner is ready for your AI API integration.</p><div className="flex flex-wrap gap-3"><a href={whatsappHref(undefined, aiQuery)} target="_blank" rel="noreferrer" className="rounded-full border border-emerald-400/60 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400 hover:text-[#080d0b]">Book a package ↗</a><button type="submit" className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#080d0b] transition hover:bg-emerald-300">Suggest my trails ↗</button></div></div></form>
          </div>
          {hasAskedAi && <div className="mt-8 border-t border-white/10 pt-7">{aiResults.length > 0 ? <><p className="text-sm font-semibold text-emerald-300">Here are the closest matches for your trip:</p><div className="mt-4 grid gap-4 md:grid-cols-3">{aiResults.map((trek) => <div key={trek.name} className="rounded-2xl border border-white/10 bg-black/20 p-5"><p className="text-xs uppercase tracking-[0.18em] text-white/45">{trek.region} · {trek.detail}</p><h3 className="mt-2 text-xl font-semibold">{trek.name}</h3><p className="mt-2 text-sm leading-6 text-white/60">{trek.description}</p><a href={whatsappHref(trek, aiQuery)} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full border border-emerald-400/60 px-4 py-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400 hover:text-[#080d0b]">Book via WhatsApp ↗</a></div>)}</div></> : <p className="text-sm leading-6 text-white/60">I couldn’t find an exact match yet. Try adding a region, number of days, or words like forest, sunrise, lakes, or summit.</p>}</div>}
        </section>

        <div className="relative mt-12 max-w-2xl"><label htmlFor="trek-search" className="sr-only">Search treks by name or location</label><span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-emerald-300">⌕</span><input id="trek-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search treks, states, countries, or locations" className="w-full rounded-2xl border border-white/15 bg-white/[0.06] py-4 pl-14 pr-5 text-white outline-none transition placeholder:text-white/35 focus:border-emerald-400/70 focus:bg-white/[0.09]" /></div>

        <section className="mt-16" aria-labelledby="regions-heading"><div><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Choose your direction</p><h2 id="regions-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Where do you want to wander?</h2></div><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{regions.map((region) => <Link href={`/exploretrails/${region.slug}`} key={region.name} className="group relative min-h-72 overflow-hidden rounded-3xl border border-white/10 text-left transition duration-300 hover:-translate-y-1 hover:border-emerald-400/60"><Image src={region.image} alt={`${region.name} mountains`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-[#080d0b]/45 to-transparent" /><div className="relative flex min-h-72 flex-col justify-between p-6"><span className="text-sm font-semibold text-emerald-300">{region.accent}</span><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">{region.country}</p><h3 className="mt-2 text-2xl font-semibold">{region.name}</h3><p className="mt-2 text-sm leading-6 text-white/70">{region.description}</p><span className="mt-4 inline-flex text-sm font-semibold text-emerald-300">Explore {region.name} ↗</span></div></div></Link>)}</div></section>

        <section className="mt-20" aria-labelledby="treks-heading"><div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end"><div><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">All trails</p><h2 id="treks-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Find a trail that calls you.</h2></div><p className="text-sm text-white/50">{visibleTreks.length} {visibleTreks.length === 1 ? "trek" : "treks"} found</p></div>{visibleTreks.length > 0 ? <div className="mt-8 grid gap-6 lg:grid-cols-2">{visibleTreks.map((trek) => <article key={trek.name} className="group relative min-h-96 overflow-hidden rounded-[2rem] border border-white/10 bg-[#101b15]"><Image src={trek.image} alt={trek.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-[#080d0b]/45 to-transparent" /><div className="relative flex min-h-96 flex-col justify-end p-7 sm:p-9"><p className="text-sm font-medium text-emerald-300">{trek.detail}</p><h3 className="mt-3 text-3xl font-semibold">{trek.name}</h3><p className="mt-2 text-sm text-white/55">{trek.location} · {trek.country}</p><p className="mt-4 max-w-lg leading-7 text-white/70">{trek.description}</p><div className="mt-6 flex flex-wrap items-center gap-3"><Link href={`/exploretrails/${trek.regionSlug}/${trek.slug}`} className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#080d0b] hover:bg-emerald-300">Know about this ↗</Link><a href={whatsappHref(trek)} target="_blank" rel="noreferrer" className="rounded-full border border-emerald-400/60 px-5 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-400 hover:text-[#080d0b]">Book via WhatsApp ↗</a></div></div></article>)}</div> : <div className="mt-8 rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center"><p className="text-lg font-semibold">No trails found</p><p className="mt-2 text-white/55">Try a different trek name, state, country, or location.</p></div>}</section>
      </div>
    </main>
  );
}
