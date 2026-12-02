import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { AppContext } from "../../../app/providers/AppContext";

export function GaleriaProdutos() {
  const { promocoes } = useContext(AppContext);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [pausado, setPausado] = useState(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  const toqueInicial = useRef(null);

  useEffect(() => {
    if (pausado || promocoes.length < 2) return undefined;

    const intervalo = window.setInterval(() => {
      setIndiceAtual((indice) => (indice + 1) % promocoes.length);
    }, 5000);

    return () => window.clearInterval(intervalo);
  }, [pausado, promocoes.length]);

  if (promocoes.length === 0) return null;

  const produto = promocoes[indiceAtual % promocoes.length];

  function navegar(direcao) {
    setIndiceAtual((indice) =>
      (indice + direcao + promocoes.length) % promocoes.length,
    );
  }

  function finalizarToque(evento) {
    if (toqueInicial.current === null) return;
    const diferenca = toqueInicial.current - evento.changedTouches[0].clientX;
    if (Math.abs(diferenca) > 40) navegar(diferenca > 0 ? 1 : -1);
    toqueInicial.current = null;
  }

  return (
    <section aria-labelledby="galeria-produtos-titulo" className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-7 sm:py-9">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-green-700 sm:text-sm">
              Ofertas especiais
            </p>
            <h2 id="galeria-produtos-titulo" className="text-xl font-bold text-gray-900 sm:text-2xl">
              20% de desconto
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Três produtos selecionados para você aproveitar.
            </p>
          </div>
          <a
            href="#todos-produtos"
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700"
          >
            Ver todos
          </a>
        </div>

        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Ofertas de produtos"
          onTouchStart={(evento) => {
            toqueInicial.current = evento.changedTouches[0].clientX;
          }}
          onTouchEnd={finalizarToque}
          className="relative overflow-hidden rounded-2xl border border-green-100 bg-white shadow-md"
        >
          <div
            key={produto.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${indiceAtual + 1} de ${promocoes.length}: ${produto.title}`}
            aria-live={pausado ? "polite" : "off"}
            className="grid min-h-[34rem] grid-cols-1 md:min-h-72 md:grid-cols-2"
          >
            <Link
              to={`/produto/${produto.id}`}
              className="relative flex h-56 items-center justify-center bg-emerald-50/60 p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-green-700 sm:h-64 md:h-72"
              aria-label={`Ver oferta de ${produto.title}`}
            >
              <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1.5 text-sm font-bold text-white shadow">
                20% OFF
              </span>
              <img
                src={produto.image}
                alt={produto.title}
                className="h-44 w-44 object-contain sm:h-52 sm:w-52 md:h-60 md:w-60"
              />
            </Link>

            <div className="flex min-h-80 flex-col justify-center p-5 sm:p-8 md:min-h-72 md:p-10">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-green-700">
                Oferta {indiceAtual + 1} de {promocoes.length}
              </p>
              <h3 className="line-clamp-2 min-h-14 text-xl font-bold text-gray-900 sm:min-h-16 sm:text-2xl">
                {produto.title}
              </h3>
              <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-relaxed text-gray-600 sm:min-h-20 sm:text-base">
                {produto.description}
              </p>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-2xl font-bold text-green-700 sm:text-3xl">
                  R$ {produto.price.toFixed(2)}
                </p>
                <p className="text-base text-gray-500 line-through">
                  De R$ {produto.precoOriginal.toFixed(2)}
                </p>
              </div>
              <Link
                to={`/produto/${produto.id}`}
                className="mt-5 inline-flex min-h-11 w-fit items-center justify-center rounded-lg bg-green-700 px-5 py-2.5 font-semibold text-white transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                Aproveitar oferta
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-green-100 bg-green-50/70 px-4 py-3">
            <button
              type="button"
              onClick={() => setPausado((estado) => !estado)}
              aria-label={pausado ? "Retomar troca automática" : "Pausar troca automática"}
              aria-pressed={pausado}
              className="min-h-10 rounded-full bg-white px-4 text-sm font-semibold text-gray-700 shadow transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700"
            >
              {pausado ? "Reproduzir" : "Pausar"}
            </button>

            <button
              type="button"
              onClick={() => navegar(-1)}
              aria-label="Mostrar oferta anterior"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-gray-800 shadow transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700"
            >
              <span aria-hidden="true" className="text-xl">‹</span>
            </button>

            <div className="flex items-center gap-2" aria-label="Selecionar oferta">
              {promocoes.map((oferta, indice) => (
                <button
                  key={oferta.id}
                  type="button"
                  onClick={() => setIndiceAtual(indice)}
                  aria-label={`Mostrar oferta ${indice + 1}: ${oferta.title}`}
                  aria-current={indice === indiceAtual ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 ${indice === indiceAtual ? "w-7 bg-green-700" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => navegar(1)}
              aria-label="Mostrar próxima oferta"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-gray-800 shadow transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700"
            >
              <span aria-hidden="true" className="text-xl">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
