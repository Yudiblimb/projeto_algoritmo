import { useEffect, useState } from "react";

const ITEMS = [
  { id: "teoria", n: "01", label: "Modelo vetorial" },
  { id: "matriz", n: "02", label: "Matriz de notas" },
  { id: "comparador", n: "03", label: "Comparador" },
  { id: "similaridades", n: "04", label: "Similaridades" },
  { id: "recomendacao", n: "05", label: "Recomendação" },
];

export default function Toc() {
  const [active, setActive] = useState("teoria");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    ITEMS.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="toc">
      <div className="toc-title">Índice</div>
      {ITEMS.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={active === it.id ? "active" : ""}
        >
          <span className="toc-n">{it.n}</span>
          {it.label}
        </a>
      ))}
    </nav>
  );
}
