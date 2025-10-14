export default function ItemRow({ item, value = 0, onChange }) {
  const dec = () => onChange(Math.max(0, (Number(value) || 0) - 1));
  const inc = () => onChange((Number(value) || 0) + 1);

  return (
    <div className="item">
      <div className="item-meta">
        <div className="item-name">{item.name}</div>
        <div className="item-sub">{item.size} • PAR {item.par}</div>
      </div>

      <div className="counter">
        <button type="button" className="btn-icon" onClick={dec} aria-label="decrease">–</button>
        <div className="counter-value">{value ?? 0}</div>
        <button type="button" className="btn-icon" onClick={inc} aria-label="increase">+</button>
      </div>
    </div>
  );
}
