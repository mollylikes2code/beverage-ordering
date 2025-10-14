// src/components/BottomNav.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useBeverageStore } from "@/store/useBeverageStore";

function cx(...xs){ return xs.filter(Boolean).join(" "); }

export default function BottomNav(){
  const { pathname } = useLocation();
  const orderCount = useBeverageStore(s => s.orderCount());

  const Item = ({ to, label }) => (
    <Link
      to={to}
      className={cx(
        "flex-1 text-center py-2 rounded-xl",
        pathname === to ? "bg-white/15" : "bg-white/5 hover:bg-white/10"
      )}
    >
      <span className="text-sm">{label}</span>
    </Link>
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-neutral-950/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-3 py-2 flex items-center gap-2">
        <Item to="/count" label="Start Count" />
        <div className="relative flex-1">
          <Item to="/order-start" label="Start Order" /> {/* <-- changed */}
          {orderCount > 0 && (
            <span className="absolute -top-2 right-3 inline-flex items-center justify-center text-xs px-2 py-0.5 rounded-full bg-indigo-500">
              {orderCount}
            </span>
          )}
        </div>
        <Item to="/settings/beverages" label="Beverage Settings" />
      </div>
    </nav>
  );
}
