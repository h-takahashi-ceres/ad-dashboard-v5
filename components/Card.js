export default function Card({ children, className }) {
  return (
    <div
      className={
        "rounded-xl border border-slate-200 bg-white p-5 shadow-card " +
        (className || "")
      }
    >
      {children}
    </div>
  );
}
