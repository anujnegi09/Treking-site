
import Image from "next/image";
import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Adventure with purpose",
    description:
      "Every trek is an opportunity to discover new places, challenge yourself, and create memories that last a lifetime.",
  },
  {
    number: "02",
    title: "Safety comes first",
    description:
      "We believe great adventures begin with responsible planning, experienced guides, and respect for the mountains.",
  },
  {
    number: "03",
    title: "Respect the Himalayas",
    description:
      "We encourage responsible trekking, respect for local communities, and leaving every trail cleaner than we found it.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080d0b] text-white">
      {/* Hero */}
      <section className="relative flex min-h-[75vh] items-center overflow-hidden">
        <Image
          src="/images/about-hero.jpg"
          alt="A trekker exploring the Himalayan mountains"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 md:px-12">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">
            Our story · Our mountains
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            We believe the
            <br />
            best stories happen
            <br />
            <span className="text-emerald-400">out there.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            We bring people closer to the Himalayas through meaningful
            adventures, unforgettable trails, and a deep respect for nature.
          </p>

          <Link
            href="/explore"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-4 font-semibold text-black transition hover:bg-emerald-400"
          >
            Explore our treks <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right md:block">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            Find your own path
          </p>
          <p className="mt-2 text-sm text-white/90">The Himalayas, India</p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:px-12 md:py-32">
        <div className="relative min-h-[420px] overflow-hidden rounded-2xl">
          <Image
            src="/images/himalayan-trek.jpg"
            alt="A mountain trail surrounded by Himalayan peaks"
            fill
            className="object-cover transition duration-700 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="md:pl-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Who we are
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
            More than a trek.
            <br />
            A way of seeing the world.
          </h2>

          <p className="mt-7 leading-8 text-white/65">
            We started with a simple idea: the mountains have a way of
            changing how we see ourselves and the world around us. A quiet
            trail, a sunrise above the clouds, or a conversation with a local
            guide can become a memory that stays with us forever.
          </p>

          <p className="mt-5 leading-8 text-white/65">
            Our goal is to help more people experience these moments through
            thoughtfully planned treks, welcoming communities, and adventures
            that put people and nature first.
          </p>

          <div className="mt-9 h-px w-full bg-white/15" />

          <p className="mt-5 text-sm tracking-wide text-white/80">
            Come for the mountains. Leave with a story.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-white/10 bg-white/[0.03] px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              What guides us
            </p>

            <h2 className="mt-5 text-3xl font-semibold md:text-5xl">
              The values behind every journey.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-2xl border border-white/10 bg-[#0b120f] p-8 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50"
              >
                <span className="text-sm font-medium text-emerald-400">
                  {value.number}
                </span>

                <h3 className="mt-7 text-xl font-semibold">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-white/60">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Local connection */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:px-12 md:py-32">
        <div className="order-2 md:order-1 md:pr-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            People & places
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
            The mountains are home to more than just views.
          </h2>

          <p className="mt-7 leading-8 text-white/65">
            Behind every trail are communities, traditions, and people whose
            knowledge makes the journey special. We believe exploring a place
            also means appreciating its culture and treating its people with
            respect.
          </p>

          <p className="mt-5 leading-8 text-white/65">
            From the first step to the final descent, we want every adventure
            to leave a positive impression on both travellers and the places
            they visit.
          </p>
        </div>

        <div className="relative order-1 min-h-[420px] overflow-hidden rounded-2xl md:order-2">
          <Image
            src="/images/local-culture.jpg"
            alt="Life and culture in a Himalayan mountain village"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 md:px-12 md:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 px-6 py-20 text-center md:px-12">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#101b15] to-[#080d0b]" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Your next chapter awaits
            </p>

            <h2 className="mt-5 text-4xl font-semibold md:text-6xl">
              The mountains are calling.
            </h2>

            <p className="mt-6 leading-8 text-white/65">
              Find a trail that inspires you, step outside your comfort zone,
              and discover what awaits beyond the next turn.
            </p>

            <Link
              href="/explore"
              className="mt-9 inline-flex rounded-full bg-emerald-500 px-8 py-4 font-semibold text-black transition hover:bg-emerald-400"
            >
              Find your next trek ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}