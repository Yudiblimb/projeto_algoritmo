export default function Section({ id, number, title, lead, children }) {
  return (
    <section className="section" id={id}>
      <header className="section-head">
        <span className="sec-num">{number}</span>
        <div className="sec-headtext">
          <h2 className="sec-title">{title}</h2>
          {lead && <p className="sec-lead">{lead}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}
