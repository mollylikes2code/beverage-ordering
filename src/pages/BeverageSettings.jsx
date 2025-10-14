// src/pages/BeverageSettings.jsx
import React, { useMemo, useState } from "react";
import { useBeverageStore } from "@/store/useBeverageStore";
import BottomNav from "@/components/BottomNav";

function cx(...xs){ return xs.filter(Boolean).join(" "); }

export default function BeverageSettings(){
  const items = useBeverageStore(s => s.items);
  const addBeverage = useBeverageStore(s => s.addBeverage);

  const [form, setForm] = useState({ name: "", category: "", par: "", size: "" });
  const [notice, setNotice] = useState("");

  const byCat = useMemo(() => {
    const map = new Map();
    (items || []).forEach(it => {
      const k = it.category || "Uncategorized";
      if(!map.has(k)) map.set(k, []);
      map.get(k).push(it);
    });
    return Array.from(map.entries());
  }, [items]);

  function submit(e){
    e.preventDefault();
    if(!form.name.trim()){
      setNotice("Name is required.");
      return;
    }
    addBeverage({
      name: form.name,
      category: form.category || "Uncategorized",
      par: Number(form.par) || 0,
      size: form.size || ""
    });
    setForm({ name: "", category: "", par: "", size: "" });
    setNotice("Beverage added!");
    setTimeout(()=>setNotice(""), 1500);
  }

  return (
    <div className="min-h-screen w-full bg-neutral-950 text-neutral-100 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex items-center justify-between">
          <h1 className="text-base sm:text-lg font-semibold tracking-tight">Beverage Settings</h1>
          <div className="text-[11px] sm:text-xs text-neutral-400">Manage catalog & par</div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-3 sm:px-4 py-4 sm:py-6 grid gap-6 md:grid-cols-2">
        {/* Left: Add new beverage */}
        <section className="space-y-3">
          <h2 className="text-sm sm:text-base font-semibold">Add Beverage</h2>
          <form onSubmit={submit} className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="col-span-2 text-xs text-neutral-300">Name
                <input
                  className="mt-1 w-full rounded-lg bg-neutral-900 border border-white/10 px-3 py-2"
                  value={form.name}
                  onChange={e=>setForm(f=>({...f, name:e.target.value}))}
                  placeholder="e.g., Buffalo Trace 750ml"
                />
              </label>
              <label className="text-xs text-neutral-300">Category
                <input
                  className="mt-1 w-full rounded-lg bg-neutral-900 border border-white/10 px-3 py-2"
                  value={form.category}
                  onChange={e=>setForm(f=>({...f, category:e.target.value}))}
                  placeholder="Whiskey"
                />
              </label>
              <label className="text-xs text-neutral-300">Par
                <input
                  type="number"
                  className="mt-1 w-full rounded-lg bg-neutral-900 border border-white/10 px-3 py-2"
                  value={form.par}
                  onChange={e=>setForm(f=>({...f, par:e.target.value}))}
                  placeholder="6"
                  min={0}
                />
              </label>
              <label className="col-span-2 text-xs text-neutral-300">Size (optional)
                <input
                  className="mt-1 w-full rounded-lg bg-neutral-900 border border-white/10 px-3 py-2"
                  value={form.size}
                  onChange={e=>setForm(f=>({...f, size:e.target.value}))}
                  placeholder="750ml"
                />
              </label>
            </div>
            <button type="submit" className="w-full h-10 rounded-xl bg-emerald-600 hover:bg-emerald-500">
              Add Beverage
            </button>
            {notice && <p className="text-xs text-emerald-300">{notice}</p>}
          </form>
          <p className="text-[11px] text-neutral-400">Tip: Par is your target on-hand quantity.</p>
        </section>

        {/* Right: Current catalog */}
        <section className="space-y-3">
          <h2 className="text-sm sm:text-base font-semibold">Catalog</h2>
          <div className="space-y-3">
            {byCat.map(([cat, rows]) => (
              <div key={cat} className="rounded-2xl border border-white/10 bg-white/5">
                <div className="px-3 py-2 border-b border-white/10 text-neutral-300 text-sm">{cat}</div>
                <ul className="divide-y divide-white/5">
                  {rows.map(it => (
                    <li key={it.id} className="px-3 py-2 text-sm flex items-center justify-between">
                      <div>
                        <div className="font-medium">{it.name}</div>
                        <div className="text-xs text-neutral-400">Par {it.par}{it.size ? ` • ${it.size}` : ""}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {byCat.length === 0 && (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-neutral-400">
                No beverages yet. Add your first on the left.
              </div>
            )}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
