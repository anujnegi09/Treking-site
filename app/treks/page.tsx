"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type Region = {
  name: string;
  country: string;
  description: string;
  image: string;
  accent: string;
};

type Trek = {
  name: string;
  region: string;
  country: string;
  location: string;
  detail: string;
  description: string;
  image: string;
};

const regions: Region[] = [
  {
    name: "Uttarakhand",
    country: "India",
    description: "Alpine meadows, quiet valleys, and some of the Himalayas’ most welcoming trails.",
    image: "/images/himalayan-trek.jpg",
    accent: "01",
  },
  {
    name: "Himachal Pradesh",
    country: "India",
    description: "Pine forests, high passes, and routes that reward every extra step.",
    image: "/images/about-hero.jpg",
    accent: "02",
  },
  {
    name: "Nepal",
    country: "Nepal",
    description: "Legendary mountain paths, warm villages, and views that reach beyond the clouds.",
    image: "/images/himalayan-trek.jpg",
    accent: "03",
  },
  {
    name: "Kashmir",
    country: "India",
    description: "Wildflower meadows, glacial lakes, and wide-open Himalayan horizons.",
    image: "/images/about-hero.jpg",
    accent: "04",
  },
];

const treks: Trek[] = [
  { name: "Valley of Flowers", region: "Uttarakhand", country: "India", location: "Chamoli, Uttarakhand", detail: "6 days · Moderate", description: "A summer trail through a high-altitude valley painted with wildflowers.", image: "/images/himalayan-trek.jpg" },
  { name: "Kedarkantha Summit", region: "Uttarakhand", country: "India", location: "Sankri, Uttarakhand", detail: "5 days · Beginner friendly", description: "A rewarding summit climb with snowy ridgelines and a sunrise to remember.", image: "/images/about-hero.jpg" },
  { name: "Hampta Pass", region: "Himachal Pradesh", country: "India", location: "Manali, Himachal Pradesh", detail: "5 days · Moderate", description: "Cross from lush valleys into the dramatic high-desert landscape of Spiti.", image: "/images/about-hero.jpg" },
  { name: "Pin Parvati Pass", region: "Himachal Pradesh", country: "India", location: "Parvati Valley, Himachal Pradesh", detail: "11 days · Challenging", description: "A beautiful, demanding traverse for trekkers ready to go further.", image: "/images/himalayan-trek.jpg" },
  { name: "Everest Base Camp", region: "Nepal", country: "Nepal", location: "Khumbu, Nepal", detail: "14 days · Challenging", description: "Walk beneath the world’s highest peaks through legendary Sherpa country.", image: "/images/himalayan-trek.jpg" },
  { name: "Annapurna Circuit", region: "Nepal", country: "Nepal", location: "Annapurna, Nepal", detail: "12 days · Moderate", description: "A classic Himalayan circuit of villages, passes, and changing landscapes.", image: "/images/about-hero.jpg" },
  { name: "Great Lakes Trek", region: "Kashmir", country: "India", location: "Sonamarg, Kashmir", detail: "7 days · Moderate", description: "A string of turquoise alpine lakes set among Kashmir’s flower-filled meadows.", image: "/images/himalayan-trek.jpg" },
  { name: "Tarsar Marsar", region: "Kashmir", country: "India", location: "Pahalgam, Kashmir", detail: "6 days · Moderate", description: "A peaceful route through pine forests, high passes, and twin alpine lakes.", image: "/images/about-hero.jpg" },
];

export default function TreksPage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const visibleTreks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return treks.filter((trek) => {
      const matchesRegion = !selectedRegion || trek.region === selectedRegion;
      const searchableText = `${trek.name} ${trek.location} ${trek.region} ${trek.country}`.toLowerCase();
      return matchesRegion && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [query, selectedRegion]);

  const activeRegion = regions.find((region) => region.name === selectedRegion);

  return (
    <main className="min-h-screen bg-[#080d0b] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Explore trails</p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">Start with a place. Leave with a story.</h1>
          <p className="mt-6 text-lg leading-8 text-white/65">Choose a region to see its trails, or search by trek name, location, country, or state.</p>
        </div>

        <div className="relative mt-12 max-w-2xl">
          <label htmlFor="trek-search" className="sr-only">Search treks by name or location</label>
          <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-emerald-300">⌕</span>
          <input id="trek-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search treks, states, countries, or locations" className="w-full rounded-2xl border border-white/15 bg-white/[0.06] py-4 pl-14 pr-5 text-white outline-none transition placeholder:text-white/35 focus:border-emerald-400/70 focus:bg-white/[0.09]" />
        </div>

        <section className="mt-16" aria-labelledby="regions-heading">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Choose your direction</p>
              <h2 id="regions-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Where do you want to wander?</h2>
            </div>
            {selectedRegion && <button type="button" onClick={() => setSelectedRegion(null)} className="text-left text-sm font-semibold text-emerald-300 hover:text-emerald-200">Show all regions ↗</button>}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {regions.map((region) => {
              const isSelected = selectedRegion === region.name;
              return <button type="button" key={region.name} onClick={() => setSelectedRegion(isSelected ? null : region.name)} aria-pressed={isSelected} className={`group relative min-h-72 overflow-hidden rounded-3xl border text-left transition duration-300 hover:-translate-y-1 ${isSelected ? "border-emerald-300 ring-2 ring-emerald-300/30" : "border-white/10 hover:border-emerald-400/60"}`}><Image src={region.image} alt={`${region.name} mountains`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-[#080d0b]/45 to-transparent" /><div className="relative flex min-h-72 flex-col justify-between p-6"><span className="text-sm font-semibold text-emerald-300">{region.accent}</span><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">{region.country}</p><h3 className="mt-2 text-2xl font-semibold">{region.name}</h3><p className="mt-2 text-sm leading-6 text-white/70">{region.description}</p></div></div></button>;
            })}
          </div>
        </section>

        <section className="mt-20" aria-labelledby="treks-heading">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">{activeRegion ? `${activeRegion.name} trails` : "All trails"}</p><h2 id="treks-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{activeRegion ? `Treks in ${activeRegion.name}` : "Find a trail that calls you."}</h2></div><p className="text-sm text-white/50">{visibleTreks.length} {visibleTreks.length === 1 ? "trek" : "treks"} found</p>
          </div>

          {visibleTreks.length > 0 ? <div className="mt-8 grid gap-6 lg:grid-cols-2">{visibleTreks.map((trek) => <article key={trek.name} className="group relative min-h-96 overflow-hidden rounded-[2rem] border border-white/10 bg-[#101b15]"><Image src={trek.image} alt={trek.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-[#080d0b]/45 to-transparent" /><div className="relative flex min-h-96 flex-col justify-end p-7 sm:p-9"><p className="text-sm font-medium text-emerald-300">{trek.detail}</p><h3 className="mt-3 text-3xl font-semibold">{trek.name}</h3><p className="mt-2 text-sm text-white/55">{trek.location} · {trek.country}</p><p className="mt-4 max-w-lg leading-7 text-white/70">{trek.description}</p><Link href="/contact" className="mt-6 w-fit rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#080d0b] hover:bg-emerald-300">Plan this trek ↗</Link></div></article>)}</div> : <div className="mt-8 rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center"><p className="text-lg font-semibold">No trails found</p><p className="mt-2 text-white/55">Try a different trek name, state, country, or location.</p></div>}
        </section>
      </div>
    </main>
  );
}
