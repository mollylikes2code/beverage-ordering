// src/store/useBeverageStore.js
import { create } from "zustand";
import { load, save } from "@/utils/storage";
import { SEED_ITEMS } from "@/data/seed";

/**
 * Beverage Store (single export)
 * - items, working: current count workflow
 * - order: array of { id, name, category, qty }
 * - helpers to compute deficits and build an order from par
 * - robust merge logic so you never get duplicate lines
 */

export const useBeverageStore = create((set, get) => ({
  // ===== Core state =====
  items: load("items", SEED_ITEMS),                 // hydrate from storage or seeds
  working: load("working", {}),                     // in-progress counts by itemId
  order: load("order", []),                         // [{ id, name, category, qty }]
  countSelections: load("countSelections", {
    sake: false,
    wine: false,
    spirits: false,
    partials: false,
  }),
  activeCountId: load("activeCountId", null),

  // ===== UI/flow helpers =====
  setSelections: (sel) => {
    save("countSelections", sel);
    set({ countSelections: sel });
  },

  startCount: () => {
    const id = crypto?.randomUUID?.() ?? String(Date.now());
    save("activeCountId", id);
    set({ activeCountId: id, working: {} });
    save("working", {});
  },

  setItemCount: (itemId, val) => {
    const working = { ...get().working, [itemId]: val };
    set({ working });
    save("working", working);
  },

  saveSection: () => {
    // reserved for future per-section saves if you group the count
  },

  /**
   * Build a summary snapshot from current working values + items.
   * Returns: { summary: Array<{ id, name, category, count, par, under, need }> }
   */
  submitCount: () => {
    const { items, working } = get();
    const summary = items.map((it) => {
      const count = Number(working[it.id] ?? 0);
      const par = Number(it.par ?? 0);
      const under = count < par;
      return { ...it, count, par, under, need: Math.max(par - count, 0) };
    });
    return { summary };
  },

  /**
   * Merge a summary of under-par items into the order (quantity = `need`)
   * Uses the same merging behavior as addItemsToOrder to avoid duplicate lines.
   */
  meetParToCart: (summary) => {
    const toAdd = (summary || [])
      .filter((s) => s.under && s.need > 0)
      .map((s) => ({
        id: s.id,
        name: s.name,
        category: s.category,
        qty: s.need,
      }));
    if (toAdd.length) get().addItemsToOrder(toAdd);
  },

  /**
   * Convenience: recompute deficits from current working items and merge into order.
   * (Calls submitCount() internally so you don't have to thread the summary around.)
   */
  generateOrderFromPar: () => {
    const res = get().submitCount?.();
    const summary = res?.summary || [];
    get().meetParToCart(summary);
  },

  // ===== ORDER EDITING / MERGE LOGIC =====

  /**
   * Add arbitrary items to the order. Merges quantities by id.
   * itemsToAdd: Array<{ id, name, category, qty }>
   */
  addItemsToOrder: (itemsToAdd = []) => {
    const cur = get().order || [];
    const merged = [...cur];

    itemsToAdd.forEach((add) => {
      const i = merged.findIndex((x) => x.id === add.id);
      if (i >= 0) {
        merged[i] = {
          ...merged[i],
          qty: (Number(merged[i].qty) || 0) + (Number(add.qty) || 0),
        };
      } else {
        merged.push({
          id: add.id,
          name: add.name,
          category: add.category,
          qty: Number(add.qty) || 1,
        });
      }
    });

    set({ order: merged });
    save("order", merged);
  },

  setOrderQty: (id, qty) => {
    const next = (get().order || [])
      .map((it) =>
        it.id === id ? { ...it, qty: Math.max(0, Number(qty) || 0) } : it
      )
      .filter((it) => it.qty > 0);
    set({ order: next });
    save("order", next);
  },

  incOrderQty: (id, step = 1) => {
    const next = (get().order || []).map((it) =>
      it.id === id
        ? { ...it, qty: Math.max(0, (Number(it.qty) || 0) + Number(step || 0)) }
        : it
    );
    set({ order: next });
    save("order", next);
  },

  decOrderQty: (id, step = 1) => {
    const next = (get().order || [])
      .map((it) =>
        it.id === id
          ? {
              ...it,
              qty: Math.max(0, (Number(it.qty) || 0) - Number(step || 0)),
            }
          : it
      )
      .filter((it) => it.qty > 0);
    set({ order: next });
    save("order", next);
  },

  removeFromOrder: (id) => {
    const next = (get().order || []).filter((it) => it.id !== id);
    set({ order: next });
    save("order", next);
  },

  orderCount: () =>
    (get().order || []).reduce((a, it) => a + (Number(it.qty) || 0), 0),

  clearOrder: () => {
    set({ order: [] });
    save("order", []);
  },

  // ===== Optional: lightweight order history (safe to ignore if unused) =====
  orderHistory: load("orderHistory", []), // [{ id, createdAt, lines: [{id, name, category, qty}] }]

  submitCurrentOrder: () => {
    const order = get().order || [];
    if (!order.length) return null;
    const record = {
      id: "ord_" + Math.random().toString(36).slice(2),
      createdAt: new Date().toISOString(),
      lines: order.map((l) => ({
        id: l.id,
        name: l.name,
        category: l.category,
        qty: Number(l.qty) || 0,
      })),
    };
    const history = [record, ...get().orderHistory];
    set({ orderHistory: history, order: [] });
    save("orderHistory", history);
    save("order", []); // clear cart after submit
    return record;
  },
}));
