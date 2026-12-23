"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiSend } from "react-icons/fi";
import { GiWheat } from "react-icons/gi";
import { api, errorMessage } from "@/lib/api";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { dashboardFor } from "@/lib/utils";
import { taka } from "@/lib/utils";

interface Suggestion { id: string; title: string; image: string; pricePerKg: number; district: string }
interface Msg { from: "me" | "ai"; text: string; suggestions?: Suggestion[]; failed?: boolean }

const IDEAS = [
  "Which fruits can I order this month?",
  "Cheapest rice batch with delivery to Dhaka?",
  "ঢাকার কাছে কোন সবজি পাওয়া যাবে?",
  "What is the best gift for family from the farm?",
];

function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "ai", text: "Hi! I am Krishi Sahayok. Tell me what you want to cook or buy, and I will suggest open harvest batches that are really available now." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);

  const send = async (text: string) => {
    const q = text.trim();
    if (q.length < 2 || busy) return;
    setInput("");
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setBusy(true);
    try {
      const res = await api<{ reply: string; suggestions: Suggestion[] }>("/api/ai/assistant", { method: "POST", body: { message: q } });
      setMsgs((m) => [...m, { from: "ai", text: res.reply, suggestions: res.suggestions }]);
    } catch (err) {
      toast.error(errorMessage(err));
      setMsgs((m) => [...m, { from: "ai", text: errorMessage(err), failed: true }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight">AI Harvest Assistant</h1>
        <p className="mt-2 opacity-70">Powered by Google Gemini. Answers come from the live list of open batches.</p>

        <div className="mt-6 flex h-[60vh] flex-col rounded-box border border-base-300 bg-base-100">
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.from === "me" ? "bg-primary text-primary-content" : m.failed ? "bg-error/10 text-error" : "bg-base-200"}`}>
                  {m.from === "ai" && !m.failed && <GiWheat className="mb-1 text-primary" />}
                  <p className="whitespace-pre-wrap">{m.text}</p>
                  {m.suggestions && m.suggestions.length > 0 && (
                    <div className="mt-3 grid gap-2">
                      {m.suggestions.map((s) => (
                        <Link key={s.id} href={`/batches/${s.id}`} className="flex items-center gap-3 rounded-xl border border-base-300 bg-base-100 p-2 text-base-content hover:border-primary">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={s.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                          <span className="min-w-0"><span className="block truncate font-semibold">{s.title}</span><span className="text-xs opacity-70">{taka(s.pricePerKg)}/kg · {s.district}</span></span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start"><div className="rounded-2xl bg-base-200 px-4 py-3"><span className="loading loading-dots loading-sm" /></div></div>
            )}
            <div ref={endRef} />
          </div>

          <div className="border-t border-base-300 p-3">
            {msgs.length <= 1 && (
              <div className="mb-3 flex flex-wrap gap-2">
                {IDEAS.map((q) => <button key={q} onClick={() => send(q)} className="btn btn-xs btn-outline">{q}</button>)}
              </div>
            )}
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
              <input className="input input-bordered flex-1" placeholder="Ask about fruits, rice, fish, honey…" value={input} maxLength={400} onChange={(e) => setInput(e.target.value)} disabled={busy} />
              <button className="btn btn-primary" disabled={busy || input.trim().length < 2} aria-label="Send"><FiSend /></button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Gate() {
  const { me } = useAuth();
  if (me && me.role !== "user") {
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-md rounded-box border border-base-300 bg-base-100 p-8 text-center">
          <h1 className="text-xl font-bold">AI Harvest Assistant is for buyers</h1>
          <p className="mt-2 text-sm opacity-70">Operators can use the &quot;Write with AI&quot; button on the Add Batch page instead.</p>
          <Link href={dashboardFor(me.role)} className="btn btn-primary mt-5">Go to my dashboard</Link>
        </div>
      </div>
    );
  }
  return <Chat />;
}

export default function AiPage() {
  return (
    <RequireAuth>
      <Gate />
    </RequireAuth>
  );
}
