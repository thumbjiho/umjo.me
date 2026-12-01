export default function Section({ title, children }) {
  return (
    <section className="mb-14">
      <h2 className="site-label mb-5">{title}</h2>
      {children}
    </section>
  );
}
