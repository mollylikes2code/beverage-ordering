// src/pages/OrderReview.jsx
import React, { useMemo, useState } from "react";
import { useBeverageStore } from "@/store/useBeverageStore";

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

// Escape quotes for CSV
function csvEscape(val) {
  return `"${String(val).replace(/"/g, '""')}"`;
}

function buildCSV(lines) {
  const headers = ["Category", "Item", "Qty"];
  const rows = lines.map((l) => [l.category, l.name, l.qty]);
  return [headers, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
}

export default function OrderReview() {
  const {
    items,
    getResolvedCart,
    generateOrderFromPar,
    clearOrderCart,
    removeFromOrderCart,
    updateOrderQty,
    addToOrderCart,
    submitCurrentOrder,
  } = useBeverageStore();

  const [showEmail, setShowEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const underPar = useMemo(() => {
    return items
      .map((it) => ({ ...it, deficit: Math.max(0, (it.par ?? 0) - (it.count ?? 0)) }))
      .filter((it) => it.deficit > 0);
  }, [items]);

  const cart = useBeverageStore((s) => s.getResolvedCart());
  const totals = useMemo(() => {
    const lines = cart.length;
    const bottles = cart.reduce((sum, l) => sum + Number(l.qty || 0), 0);
    return { lines, bottles };
  }, [cart]);

  const emailBody = useMemo(() => {
    const lines = cart.map((l) => `- ${l.name} (${l.category}) x ${l.qty}`).join("\n");
    return `Hi Vendor,\n\nPlease see our order below:\n\n${lines}\n\nThanks!`;
  }, [cart]);

  function exportCSV() {
    if (!cart.length) return;
    const csv = buildCSV(cart);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `order-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function incQty(id, delta = 1) {
    const found = cart.find((l) => l.id === id);
    const next = Math.max(0, Number(found?.qty || 0) + delta);
    updateOrderQty(id, next);
  }

  function onSubmit() {
    const rec = submitCurrentOrder?.();
    if (rec) setSubmitted(true);
  }

  return (
    <div className="min-h-screen w-full bg-neutral-950 text-neutral-100">
      {/* Header */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex items-center justify-between">
          <h1 className="text-base sm:text-lg font-semibold tracking-tight">Order Review</h1>
          <div className="hidden xs:block text-[11px] sm:text-xs text-neutral-400">
            Flow: <span className="text-neutral-200">Count</span> →{" "}
            <span className="text-neutral-200">Review</span> →{" "}
            <span className="text-neutral-200">Send</span> →{" "}
            <span className="text-neutral-200">Receive</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-3 sm:px-4 py-4 sm:py-6 grid gap-4 sm:gap-6 md:grid-cols-2">
        {/* LEFT: Under Par */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-semibold">Items Under Par</h2>
            <button
              onClick={generateOrderFromPar}
              className="rounded-xl px-3 py-2 text-sm bg-indigo-500 hover:bg-indigo-400 active:scale-[.99] transition"
            >
              Generate from Par
            </button>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden space-y-2">
            {underPar.length === 0 && (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-neutral-400">
                All set — nothing under par 🎉
              </div>
            )}
            {underPar.map((it) => (
              <div key={it.id} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="text-sm font-medium">{it.name}</div>
                <div className="text-xs text-neutral-300">{it.category}</div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-neutral-300">Deficit</span>
                  <span className="text-right font-semibold tabular-nums">{it.deficit}</span>
                </div>
                <div className="mt-3 flex justify-end">
                  <button
                    onClick={() => addToOrderCart(it.id, it.deficit || 1)}
                    className="h-10 rounded-xl px-4 text-sm bg-white/10 hover:bg-white/20"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="text-neutral-300">
                <tr className="border-b border-white/10">
                  <th className="text-left p-3">Item</th>
                  <th className="text-left p-3">Category</th>
                  <th className="text-right p-3">Deficit</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {underPar.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-neutral-400">
                      All set — nothing under par 🎉
                    </td>
                  </tr>
                )}
                {underPar.map((it) => (
                  <tr key={it.id} className="border-b border-white/5">
                    <td className="p-3">{it.name}</td>
                    <td className="p-3 text-neutral-300">{it.category}</td>
                    <td className="p-3 text-right tabular-nums">{it.deficit}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => addToOrderCart(it.id, it.deficit || 1)}
                        className="rounded-xl px-3 py-2 text-xs bg-white/10 hover:bg-white/20"
                      >
                        Add
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-neutral-400">
            Meta: This list is computed from your latest counts; mobile uses cards, desktop uses a table.
          </p>
        </section>

        {/* RIGHT: Cart */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-semibold">Order Cart</h2>
            <div className="flex gap-2">
              <button
                onClick={clearOrderCart}
                className="h-10 rounded-xl px-4 text-sm bg-white/10 hover:bg-white/20"
              >
                Clear
              </button>
              <button
                onClick={exportCSV}
                disabled={!cart.length}
                className={classNames(
                  "h-10 rounded-xl px-4 text-sm",
                  cart.length ? "bg-emerald-500 hover:bg-emerald-400" : "bg-neutral-700 cursor-not-allowed"
                )}
              >
                Export CSV
              </button>
              <button
                onClick={() => setShowEmail(true)}
                disabled={!cart.length}
                className={classNames(
                  "h-10 rounded-xl px-4 text-sm",
                  cart.length ? "bg-blue-500 hover:bg-blue-400" : "bg-neutral-700 cursor-not-allowed"
                )}
              >
                Copy Email
              </button>
            </div>
          </div>

          {/* Mobile cart */}
          <div className="sm:hidden space-y-2">
            {cart.length === 0 && (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-neutral-400">
                Cart is empty — generate from par, or add items from the left.
              </div>
            )}
            {cart.map((line) => (
              <div key={line.id} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="text-sm font-medium">{line.name}</div>
                <div className="text-xs text-neutral-300">{line.category}</div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      aria-label="decrease"
                      onClick={() => incQty(line.id, -1)}
                      className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 text-lg leading-none"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={0}
                      value={line.qty}
                      onChange={(e) => updateOrderQty(line.id, e.target.value)}
                      className="w-20 h-10 rounded-xl bg-neutral-900 border border-white/10 px-2 text-center tabular-nums"
                    />
                    <button
                      aria-label="increase"
                      onClick={() => incQty(line.id, 1)}
                      className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 text-lg leading-none"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromOrderCart(line.id)}
                    className="h-10 rounded-xl px-4 text-sm bg-white/10 hover:bg-white/20"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="text-neutral-300">
                <tr className="border-b border-white/10">
                  <th className="text-left p-3">Item</th>
                  <th className="text-left p-3">Category</th>
                  <th className="text-right p-3">Qty</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {cart.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-neutral-400">
                      Cart is empty — generate from par, or add items manually from the left.
                    </td>
                  </tr>
                )}
                {cart.map((line) => (
                  <tr key={line.id} className="border-b border-white/5">
                    <td className="p-3">{line.name}</td>
                    <td className="p-3 text-neutral-300">{line.category}</td>
                    <td className="p-3 text-right">
                      <div className="ml-auto flex items-center justify-end gap-2">
                        <button
                          aria-label="decrease"
                          onClick={() => incQty(line.id, -1)}
                          className="h-9 w-9 rounded-lg bg-white/10 hover:bg-white/20 text-lg leading-none"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min={0}
                          value={line.qty}
                          onChange={(e) => updateOrderQty(line.id, e.target.value)}
                          className="w-20 h-9 rounded-lg bg-neutral-900 border border-white/10 px-2 text-right"
                        />
                        <button
                          aria-label="increase"
                          onClick={() => incQty(line.id, 1)}
                          className="h-9 w-9 rounded-lg bg-white/10 hover:bg-white/20 text-lg leading-none"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => removeFromOrderCart(line.id)}
                        className="rounded-xl px-3 py-2 text-xs bg-white/10 hover:bg-white/20"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="text-sm text-neutral-300">
              Lines: <span className="text-neutral-100 tabular-nums">{totals.lines}</span> • Bottles:{" "}
              <span className="text-neutral-100 tabular-nums">{totals.bottles}</span>
            </div>
            <button
              onClick={onSubmit}
              disabled={!cart.length}
              className={classNames(
                "h-10 rounded-xl px-4 text-sm",
                cart.length ? "bg-fuchsia-500 hover:bg-fuchsia-400" : "bg-neutral-700 cursor-not-allowed"
              )}
            >
              Mark as Submitted
            </button>
          </div>

          <p className="text-[11px] text-neutral-400">
            Meta: Submitting would also append to an order history and (later) feed the “Receive Inventory” screen.
          </p>
        </section>
      </div>

      {/* Sticky footer */}
      <div className="sticky bottom-0 z-20 border-t border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex items-center justify-between text-sm">
          <span className="text-neutral-300">
            Next Up: Receive screen can reconcile this order to increment counts.
          </span>
          <span className={classNames("rounded-full px-3 py-1", submitted ? "bg-emerald-600" : "bg-white/10")}>
            {submitted ? "Submitted ✔" : "Draft"}
          </span>
        </div>
      </div>

      {/* Email Modal */}
      {showEmail && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/60 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-neutral-950 shadow-xl">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-base font-semibold">Email Preview</h3>
              <button
                onClick={() => setShowEmail(false)}
                className="rounded-xl px-3 py-1 text-xs bg-white/10 hover:bg-white/20"
              >
                Close
              </button>
            </div>
            <div className="p-4">
              <textarea
                value={emailBody}
                readOnly
                className="w-full h-64 resize-none rounded-lg bg-neutral-900 border border-white/10 p-3 text-sm"
              />
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(emailBody);
                  }}
                  className="h-10 rounded-xl px-4 text-sm bg-blue-500 hover:bg-blue-400"
                >
                  Copy to Clipboard
                </button>
                <button
                  onClick={() => setShowEmail(false)}
                  className="h-10 rounded-xl px-4 text-sm bg-white/10 hover:bg-white/20"
                >
                  Done
                </button>
              </div>
              <p className="mt-2 text-[11px] text-neutral-400">
                Meta: In production, this could trigger a server route or open a mail client via <code>mailto:</code>.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
