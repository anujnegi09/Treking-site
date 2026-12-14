import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d0b] px-6 py-32 text-white"><div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#101b15] p-8 sm:p-10"><p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Welcome back</p><h1 className="mt-5 text-4xl font-semibold">Continue your journey.</h1><form className="mt-8"><label className="block text-sm font-medium text-white/80">Email<input type="email" className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-emerald-400" /></label><label className="mt-5 block text-sm font-medium text-white/80">Password<input type="password" className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-emerald-400" /></label><button type="submit" className="mt-7 w-full rounded-full bg-emerald-400 px-6 py-3 font-semibold text-[#080d0b] hover:bg-emerald-300">Log in</button></form><p className="mt-7 text-sm text-white/50">New to Trekora? <Link href="/contact" className="font-semibold text-emerald-300 hover:text-emerald-200">Talk to us</Link></p></div></main>
  );
}
