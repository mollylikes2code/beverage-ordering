// src/pages/Count.jsx
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBeverageStore } from "@/store/useBeverageStore";
import CategoryAccordion from "@/components/CategoryAccordion";
import ItemRow from "@/components/ItemRow";
// import StickyBar from "@/components/StickyBar"; // not used now
import { groupBy } from "@/utils/calc";
import { SEED_ITEMS } from "@/data/seed";
import { BottleIcon, WineGlassIcon, SakeCupIcon } from "@/components/Icons";

export default function Count(){
  const nav = useNavigate();

  const {
    items = [],
    startCount,
    activeCountId,
    setItemCount,
    working,
    saveSection,
    submitCount,
    meetParToCart,
  } = useBeverageStore();

  const [summary, setSummary] = useState(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState(() => new Set());

  const data = items.length ? items : SEED_ITEMS;

  const grouped = useMemo(() => {
    const top = groupBy(data, it => it.category);
    return {
      Spirits: groupBy(top.Spirits || [], it => it.subcategory),
      Wines:   groupBy(top.Wines   || [], it => it.subcategory),
      Sakes:   groupBy(top.Sakes   || [], it => it.subcategory),
    };
  }, [data]);

  const handleSubmit = () => {
    const res = submitCount();
    setSummary(res?.summary || []);
    setSelectMode(false);
    setSelected(new Set());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSelect = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const addSelectedToOrder = () => {
    const toAdd = (summary || [])
      .filter(r => selected.has(r.id))
      .map(r => ({ id: r.id, name: r.name, category: r.category, qty: Math.max(r.need ?? 1, 1) }));
    if (!toAdd.length) return;
    useBeverageStore.getState().addItemsToOrder(toAdd);
    setSelectMode(false);
    setSelected(new Set());
    nav("/order");
  };

  const addAllUnderParAndGo = () => {
    meetParToCart(summary);
    nav("/order");
  };

  // ===== Start screen =====
  if (!activeCountId){
    return (
      <div className="container">
        <h1 className="mb-3" style={{fontSize:28, fontWeight:800}}>Beverage Count</h1>
        <button className="btn btn-primary" style={{width:"100%"}} onClick={startCount}>
          Start Count
        </button>
      </div>
    );
  }

  // ===== Summary screen =====
  if (summary){
    const under = summary.filter(r => r.under);

    return (
      <div className="container">
        <h1 className="mb-2" style={{fontSize:24, fontWeight:800}}>Count Summary</h1>
        <div className="mb-3" style={{fontSize:14, color:"var(--muted)"}}>
          {under.length} items under PAR{selectMode ? " — Select items to add" : ""}
        </div>

        <div className="stack">
          {summary.map(r => (
            <label
              key={r.id}
              className="card"
              style={{
                padding:12,
                display:"block",
                borderColor: r.under ? "#fecaca" : "#bbf7d0",
                background: r.under ? "#fff1f2" : "#f0fdf4",
                cursor: selectMode ? "pointer" : "default",
              }}
            >
              <div style={{display:"flex", alignItems:"center", gap:12}}>
                {selectMode && (
                  <input
                    type="checkbox"
                    checked={selected.has(r.id)}
                    onChange={() => toggleSelect(r.id)}
                    onClick={(e) => e.stopPropagation()}
                    style={{transform:"scale(1.2)"}}
                  />
                )}
                <div style={{flex:1}}>
                  <div style={{fontWeight:600}}>
                    {r.category} / {r.subcategory} — {r.name}
                  </div>
                  <div style={{fontSize:14}}>
                    Count: {r.count} • PAR: {r.par} {r.under ? `• Need: ${r.need}` : "• OK"}
                  </div>
                </div>
              </div>
            </label>
          ))}
        </div>

        <div className="sticky">
          {!selectMode ? (
            <div style={{display:"flex", gap:8}}>
              <button className="btn" style={{flex:1}} onClick={addAllUnderParAndGo}>
                Add all under PAR to Order
              </button>
              <button className="btn btn-primary" style={{flex:1}} onClick={() => setSelectMode(true)}>
                Select Items to Add
              </button>
            </div>
          ) : (
            <div style={{display:"flex", gap:8}}>
              <button className="btn btn-primary" style={{flex:1}} onClick={addSelectedToOrder}>
                Add Selected to Order
              </button>
              <button className="btn" style={{flex:1}} onClick={() => { setSelectMode(false); setSelected(new Set()); }}>
                Cancel
              </button>
            </div>
          )}

          <div style={{marginTop:8, display:"flex", gap:8}}>
            <button className="btn" style={{flex:1}} onClick={() => setSummary(null)}>
              Back
            </button>
            <button className="btn" style={{flex:1}} onClick={() => nav("/order")}>
              View Order
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===== Counting screen =====
  return (
    <div className="container" style={{paddingBottom:96}}>
      <h1 className="mb-3" style={{fontSize:28, fontWeight:800}}>Beverage Count</h1>

      {/* Spirits */}
      <CategoryAccordion title="Spirits" icon={<BottleIcon />} defaultOpen level="category">
        {Object.entries(grouped.Spirits).map(([sub, list]) => (
          <CategoryAccordion key={sub} title={sub} defaultOpen level="subcategory">
            <div className="stack">
              {list.map(item => (
                <ItemRow
                  key={item.id}
                  item={item}
                  value={working[item.id] ?? 0}
                  onChange={(v) => setItemCount(item.id, v)}
                />
              ))}
            </div>
            <div style={{marginTop:10}}>
              <button className="btn" onClick={saveSection}>Save Section</button>
            </div>
          </CategoryAccordion>
        ))}
      </CategoryAccordion>

      {/* Wines */}
      <CategoryAccordion title="Wines" icon={<WineGlassIcon />} defaultOpen level="category">
        {Object.entries(grouped.Wines).map(([sub, list]) => (
          <CategoryAccordion key={sub} title={sub} defaultOpen level="subcategory">
            <div className="stack">
              {list.map(item => (
                <ItemRow
                  key={item.id}
                  item={item}
                  value={working[item.id] ?? 0}
                  onChange={(v) => setItemCount(item.id, v)}
                />
              ))}
            </div>
            <div style={{marginTop:10}}>
              <button className="btn" onClick={saveSection}>Save Section</button>
            </div>
          </CategoryAccordion>
        ))}
      </CategoryAccordion>

      {/* Sakes */}
      <CategoryAccordion title="Sakes" icon={<SakeCupIcon />} defaultOpen level="category">
        {Object.entries(grouped.Sakes).map(([sub, list]) => (
          <CategoryAccordion key={sub} title={sub} defaultOpen level="subcategory">
            <div className="stack">
              {list.map(item => (
                <ItemRow
                  key={item.id}
                  item={item}
                  value={working[item.id] ?? 0}
                  onChange={(v) => setItemCount(item.id, v)}
                />
              ))}
            </div>
            <div style={{marginTop:10}}>
              <button className="btn" onClick={saveSection}>Save Section</button>
            </div>
          </CategoryAccordion>
        ))}
      </CategoryAccordion>

      <div className="sticky">
        <button className="btn btn-primary" style={{width:"100%"}} onClick={handleSubmit}>
          Submit Count
        </button>
      </div>
    </div>
  );
}
