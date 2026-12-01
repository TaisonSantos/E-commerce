import { Filtro } from "../../features/produtos/components/Filtro";
import { Logo } from "./Logo";
import { Nav } from "./Nav";

export function Header() {
  return (
    <header
      className="
        sticky
        top-0
        z-50
        w-full
        bg-[var(--color-muted)]
        shadow-sm
      "
    >
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-3 py-2 sm:flex-nowrap">
        <Logo />
        <Filtro className="order-last w-full min-w-0 sm:order-none sm:w-56 md:w-72" />
        <Nav />
      </div>
    </header>
  );
}
