import { useContext } from "react";

import { AppContext } from "../../../app/providers/AppContext";

export function Filtro({ className = "" }) {
  
  const { pesquisa, setPesquisa } = useContext(AppContext);

  return (
    <div className={`relative w-full min-w-0 ${className}`}>
      <input
        type="text"
        name="filtro"
        id="filtro"
        value={pesquisa}
        placeholder="Filtro de Pesquisa"
        aria-label="Pesquisar produtos"
        className="
          w-full
          min-w-0
          border
          rounded-lg
          py-2
          pl-4
          pr-10
          outline-none
          text-base
          sm:text-lg
        "
        onChange={(e) => setPesquisa(e.target.value)}
      />

      <button type="button" className="hover:cursor-pointer">
        <span
          className="
            material-symbols-outlined
            absolute
            right-3
            top-1/2
            -translate-y-1/2
            text-gray-500
          "
        >
          search
        </span>
      </button>
    </div>
  );
}
