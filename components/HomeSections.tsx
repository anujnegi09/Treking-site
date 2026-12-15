import Image from "next/image";
import Link from "next/link";

const reasons = [
  {
    number: "01",
    title: "Routes worth remembering",
    text: "Discover carefully chosen trails with the landscapes, pace, and challenge level that fit your kind of adventure.",
  },
  {
    number: "02",
    title: "Confidence at every step",
    text: "Get the practical details you need before you go, from route highlights to the moments that make a trek special.",
  },
  {
    number: "03",
    title: "A slower way to travel",
    text: "Trade crowded itineraries for fresh air, quiet mornings, and time to experience the mountains properly.",
  },
];

const trekHighlights = [
  {
    title: "Find your first trail",
    label: "Beginner friendly",
    text: "Gentle routes, rewarding views, and a perfect introduction to life on the trail.",
    image: "/images/himalayan-trek.jpg",
  },
  {
    title: "Go beyond ordinary",
    label: "Made for explorers",
    text: "Reach higher, wander farther, and collect the kind of stories that stay with you.",
    image: "/images/about-hero.jpg",
  },
];

export default function HomeSections() {
  return (
    <div className="bg-[#080d0b] text-white">
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              More than a destination
            </p>
            <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Leave with a full heart and a lighter step.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/65 lg:justify-self-end">
            Trailcrew helps you find the trails that feel right for you. From
            your first mountain morning to the route you will never stop
            talking about, your next journey starts with a little curiosity.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article
              key={reason.number}
              className="border-t border-white/15 pt-6"
            >
              <span className="text-sm font-semibold text-emerald-400">
                {reason.number}
              </span>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                {reason.title}
              </h3>
              <p className="mt-4 max-w-sm leading-7 text-white/60">
                {reason.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101b15] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
                Start exploring
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                A trail for every kind of wanderer.
              </h2>
            </div>
            <Link
              href="/treks"
              className="inline-flex w-fit items-center rounded-full border border-emerald-400/60 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400 hover:text-[#080d0b]"
            >
              Explore all treks <span className="ml-3">↗</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {trekHighlights.map((trek) => (
              <article
                key={trek.title}
                className="group relative min-h-105 overflow-hidden rounded-4xl bg-[#24382d] text-white"
              >
                <Image
                  src={trek.image}
                  alt={trek.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0d1a13] via-[#0d1a13]/20 to-transparent" />
                <div className="relative flex min-h-105 flex-col justify-end p-7 sm:p-10">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b9d3bd]">
                    {trek.label}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    {trek.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-7 text-white/75">
                    {trek.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="rounded-4xl border border-emerald-400/20 bg-[#101b15] px-7 py-14 text-center text-white sm:px-12 lg:px-20 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b9d3bd]">
            Your next chapter is out there
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            The best views are still ahead of you.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">
            Find a route that makes you want to pack light, wake up early, and
            take the long way home.
          </p>
          <Link
            href="/treks"
            className="mt-9 inline-flex rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-[#080d0b] transition hover:bg-emerald-300"
          >
            Discover your trail <span className="ml-3">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
