import { useState } from "react";

/**
 * Card-styled accordion.
 * Props:
 *  - title: string
 *  - icon?: ReactNode
 *  - defaultOpen?: boolean
 *  - level?: "category" | "subcategory"
 */
export default function CategoryAccordion({
  title,
  icon,
  defaultOpen = true,
  children,
  level = "category",
}) {
  const [open, setOpen] = useState(defaultOpen);
  const sizeStyle = level === "category" ? { marginTop: 12 } : { marginTop: 8 };

  return (
    <section className="section" style={sizeStyle}>
      <div className="card">
        <button
          type="button"
          className="card-header"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
        >
          <span className="title" style={{ color: "var(--bamboo-600)" }}>
            {icon}
            {title}
          </span>
          <span aria-hidden="true" style={{ color: "var(--muted)" }}>{open ? "▲" : "▼"}</span>
        </button>
        {open && <div className="card-body stack">{children}</div>}
      </div>
    </section>
  );
}
