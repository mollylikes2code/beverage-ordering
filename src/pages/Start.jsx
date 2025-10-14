import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBeverageStore } from "@/store/useBeverageStore";

export default function Start(){
  const nav = useNavigate();
  const { setSelections, startCount } = useBeverageStore();
  const [form, setForm] = useState({ sake:false, wine:false, spirits:false, partials:false });

  const begin = () => {
    setSelections(form);
    startCount();
    nav("/count");
  };

  const goOrder = () => {
    setSelections({ sake:false, wine:false, spirits:false, partials:false });
    nav("/order");
  };

  return (
    <main className="p-4">
      <h1 className="text-xl font-bold mb-3">What are you counting today?</h1>
      <label><input type="checkbox" checked={form.sake} onChange={e=>setForm(f=>({...f, sake:e.target.checked}))}/> Sake</label><br/>
      <label><input type="checkbox" checked={form.wine} onChange={e=>setForm(f=>({...f, wine:e.target.checked}))}/> Wine</label><br/>
      <label><input type="checkbox" checked={form.spirits} onChange={e=>setForm(f=>({...f, spirits:e.target.checked}))}/> Spirits</label><br/><br/>
      <label><input type="checkbox" checked={form.partials} onChange={e=>setForm(f=>({...f, partials:e.target.checked}))}/> Include partials in count?</label><br/><br/>

      <div className="flex gap-2">
        <button className="border px-4 py-2 rounded" onClick={begin}>Start Count</button>
        <button className="border px-4 py-2 rounded" onClick={goOrder}>Skip to Order</button>
      </div>
    </main>
  );
}
