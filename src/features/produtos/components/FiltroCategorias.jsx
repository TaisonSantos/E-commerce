import { useContext } from "react";

import { AppContext } from "../../../app/providers/AppContext";

export function FiltroCategorias() {
  const {
    categorias,
    categoriaSelecionada,
    setCategoriaSelecionada,
  } = useContext(AppContext);

  const capitalize = (texto) =>
    texto.replace(/\b\w/g, (letra) => letra.toUpperCase());

  return (
    <div className="w-full bg-olive-400 px-3 py-3 shadow-[inset_0_4px_8px_rgba(0,0,0,0.3)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3">
        <p className="text-center text-base font-medium sm:text-lg">Filtrar por categoria</p>
        <div className="flex w-full flex-wrap justify-center gap-2 sm:w-auto">
          <button
            type="button"
            aria-pressed={!categoriaSelecionada}
            onClick={() => setCategoriaSelecionada("")}
            className={`
              whitespace-nowrap rounded-md px-3 py-2 text-xs shadow-[inset_0_1px_3px_rgba(255,255,255,0.5)]
              transition hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800 sm:text-sm
              ${!categoriaSelecionada ? "bg-green-700 text-white" : "bg-amber-200"}
            `}
          >
            Todos
          </button>
          {categorias.map((categoria) => (
        <button
          key={categoria}
          type="button"
          aria-pressed={categoriaSelecionada === categoria}
          onClick={() => setCategoriaSelecionada(categoria)}
          className={`
            whitespace-nowrap rounded-md px-3 py-2 text-xs shadow-[inset_0_1px_3px_rgba(255,255,255,0.5)]
            transition hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800 sm:text-sm
            ${
              categoriaSelecionada === categoria
                ? "bg-green-700 text-white"
                : "bg-amber-200"
            }
          `}
        >
          {capitalize(categoria)}
        </button>
      ))}
        </div>
      </div>
    </div>
  );
}
