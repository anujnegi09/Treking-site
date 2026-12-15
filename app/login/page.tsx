"use client";

import Link from "next/link";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getFirebaseAuth } from "@/lib/firebase";

export default function LoginPage() {
  const firebaseConfigured = Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && process.env.NEXT_PUBLIC_FIREBASE_APP_ID);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(firebaseConfigured ? "" : "Firebase is not configured yet. Add the Firebase values to .env.local first.");
  const router = useRouter();

  useEffect(() => {
    if (!firebaseConfigured) return undefined;
    return onAuthStateChanged(getFirebaseAuth(), (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) router.replace("/");
    });
  }, [firebaseConfigured, router]);

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setError("");

    try {
      await signInWithPopup(getFirebaseAuth(), new GoogleAuthProvider());
      router.replace("/");
    } catch (authError) {
      const code = authError instanceof Error && "code" in authError ? String(authError.code) : "";
      if (code === "auth/popup-closed-by-user") {
        setError("The Google sign-in window was closed before completing sign-in.");
      } else if (code === "auth/popup-blocked") {
        setError("Your browser blocked the sign-in popup. Allow popups for this site and try again.");
      } else {
        setError("Google sign-in could not be completed. Check your Firebase setup and authorized domains.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await signOut(getFirebaseAuth());
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d0b] px-6 py-32 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#101b15] p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Welcome to Trailcrew</p>
        <h1 className="mt-5 text-4xl font-semibold">Continue your journey.</h1>
        <p className="mt-4 leading-7 text-white/60">Sign in or create your Trailcrew account with Google to save your trails and keep your trip planning in one place.</p>

        {loading ? <p className="mt-8 text-sm text-white/50">Checking your account…</p> : !firebaseConfigured ? null : user ? <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-950/30 p-5"><p className="text-sm text-white/60">Signed in as</p><p className="mt-1 font-semibold">{user.displayName || user.email}</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/treks" className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#080d0b] hover:bg-emerald-300">Explore trails ↗</Link><button type="button" onClick={handleSignOut} disabled={busy} className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/80 hover:border-emerald-300 hover:text-emerald-300 disabled:opacity-50">{busy ? "Signing out…" : "Sign out"}</button></div></div> : <button type="button" onClick={handleGoogleSignIn} disabled={busy} className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-gray-900 transition hover:bg-emerald-300 disabled:cursor-wait disabled:opacity-60"><span className="text-lg font-bold">G</span>{busy ? "Opening Google…" : "Continue with Google"}</button>}

        {error && <p role="alert" className="mt-5 rounded-xl border border-red-400/20 bg-red-950/30 px-4 py-3 text-sm leading-6 text-red-200">{error}</p>}
        <p className="mt-7 text-sm text-white/50">Need help planning a trek? <Link href="/contact" className="font-semibold text-emerald-300 hover:text-emerald-200">Talk to us</Link></p>
      </div>
    </main>
  );
}
