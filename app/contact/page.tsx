export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080d0b] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Contact</p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">Let&apos;s plan something unforgettable.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/65">Tell us what you are looking for and we will help you find the right direction.</p>
          <div className="mt-10 space-y-4 text-sm text-white/60"><p>hello@trailcrew.in</p><p>Dehradun, Uttarakhand</p></div>
        </div>
        <form className="rounded-3xl border border-white/10 bg-[#101b15] p-7 sm:p-10">
          <label className="block text-sm font-medium text-white/80">Your name<input className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-emerald-400" name="name" /></label>
          <label className="mt-5 block text-sm font-medium text-white/80">Email<input type="email" className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-emerald-400" name="email" /></label>
          <label className="mt-5 block text-sm font-medium text-white/80">How can we help?<textarea className="mt-2 min-h-36 w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-emerald-400" name="message" /></label>
          <button type="submit" className="mt-6 rounded-full bg-emerald-400 px-6 py-3 font-semibold text-[#080d0b] hover:bg-emerald-300">Send message</button>
        </form>
      </div>
    </main>
  );
}
