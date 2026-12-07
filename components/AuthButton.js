"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Avatar from "./Avatar";

export default function AuthButton() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const login = () =>
    supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });

  const logout = () => supabase.auth.signOut();

  if (!ready) return <div className="h-8 w-32" />;
  

  if (!user) {
    return (
      <button
        onClick={login}
        className="rounded-lg bg-emerald-500 px-4 py-1.5 font-semibold text-slate-950 hover:bg-emerald-400"
      >
        Google bilan kirish
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
     <Avatar
  src={user.user_metadata?.avatar_url || user.user_metadata?.picture}
  name={user.user_metadata?.full_name || user.email}
  size={32}
/>
      <span className="hidden text-sm text-slate-200 sm:inline">
        {user.user_metadata?.full_name || user.email}
      </span>
      <button
        onClick={logout}
        className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-emerald-500 hover:text-white"
      >
        Chiqish
      </button>
    </div>
  );
}