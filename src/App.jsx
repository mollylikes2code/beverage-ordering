// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

import Start from "@/pages/Start";
import Count from "@/pages/Count";

// Order (legacy page) — keep if you still use it somewhere
import Order from "@/pages/Order";

// New flows we added
import OrderReview from "@/pages/OrderReview";           // meet-par flow (after counting)
import StartOrder from "@/pages/StartOrder";             // skip-count flow (checkbox -> cart)
import BeverageSettings from "@/pages/BeverageSettings"; // add beverages, edit catalog

export default function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Start />} />

      {/* Counting */}
      <Route path="/count" element={<Count />} />

      {/* Legacy order page (optional) */}
      <Route path="/order" element={<Order />} />

      {/* New order flows */}
      <Route path="/order-review" element={<OrderReview />} />  {/* after count, add-to-par */}
      <Route path="/order-start" element={<StartOrder />} />    {/* skip count, checkbox list */}

      {/* Settings */}
      <Route path="/settings/beverages" element={<BeverageSettings />} />

      {/* Catch-all (keep LAST) */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
