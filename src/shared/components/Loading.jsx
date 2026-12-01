import "./Loading.css";

export function Loading() {
  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center"
      role="status"
      aria-label="Carregando"
    >
      <div className="loader" aria-hidden="true" />
    </div>
  );
}
