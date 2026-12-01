import { useContext } from "react";

import { AppContext } from "../../../app/providers/AppContext";
import { Header } from "../../../shared/components/Header";
import { BuscarCep } from "../../frete/components/BuscarCep";

export function Carrinho() {
  const { carrinho, removerCarrinho, alterarQuantidadeCarrinho, frete } =
    useContext(AppContext);

  const subtotal = carrinho.reduce(
    (acc, item) => acc + item.price * item.quantidade,
    0,
  );

  const total = subtotal + frete;

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:p-6">
        <h1 className="mb-5 text-2xl font-bold sm:mb-6 sm:text-3xl">
          Meu Carrinho
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Produtos */}
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {carrinho.length === 0 ? (
                <div className="rounded-xl bg-white p-5 text-center shadow sm:p-6">
                  <p className="text-base text-gray-500 sm:text-lg">
                    Seu carrinho está vazio.
                  </p>
                </div>
              ) : (
                carrinho.map((item) => (
                  <div
                    key={item.id}
                    className="grid min-w-0 grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 rounded-xl bg-white p-3 shadow sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:gap-4 sm:p-4"
                  >
                    <div className="flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0">
                        <h2 className="break-words text-sm font-bold sm:text-base">
                          {item.title}
                        </h2>

                        <p className="mt-1 text-sm font-bold text-green-600 sm:text-base">
                          R$ {item.price.toFixed(2)}
                        </p>

                        <div className="mt-2 flex items-center gap-3">
                          <span className="text-xs text-gray-500 sm:text-sm">
                            Quantidade
                          </span>
                          <div className="inline-flex items-center rounded-lg border border-gray-300">
                            <button
                              type="button"
                              onClick={() => alterarQuantidadeCarrinho(item.id, -1)}
                              aria-label={`Diminuir quantidade de ${item.title}`}
                              className="grid h-9 w-9 place-items-center rounded-l-lg text-lg font-semibold text-gray-700 transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600"
                            >
                              −
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-8 text-center text-sm font-medium"
                            >
                              {item.quantidade}
                            </span>
                            <button
                              type="button"
                              onClick={() => alterarQuantidadeCarrinho(item.id, 1)}
                              aria-label={`Aumentar quantidade de ${item.title}`}
                              className="grid h-9 w-9 place-items-center rounded-r-lg text-lg font-semibold text-gray-700 transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <p className="text-sm font-semibold sm:text-base">
                          Subtotal: R${" "}
                          {(
                            item.price *
                            item.quantidade
                          ).toFixed(2)}
                        </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removerCarrinho(item.id)
                      }
                      className="col-span-2 min-h-10 justify-self-end rounded-lg bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-700 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:text-base"
                    >
                      Remover
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6">
              <BuscarCep />
            </div>
          </div>

          {/* Resumo */}
          <div>
            <div className="rounded-xl bg-white p-4 shadow-lg sm:p-6 lg:sticky lg:top-20">
              <h2 className="mb-4 text-xl font-bold sm:text-2xl">
                Resumo do Pedido
              </h2>

              <div className="flex justify-between mb-3">
                <span className="text-gray-600">
                  Subtotal
                </span>

                <span>
                  R$ {subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between mb-3">
                <span className="text-gray-600">
                  Frete
                </span>

                <span>
                  R$ {frete.toFixed(2)}
                </span>
              </div>

              <hr className="my-4" />

              <div className="flex items-baseline justify-between gap-3 text-lg font-bold sm:text-2xl">
                <span>Total</span>

                <span className="text-right text-green-600">
                  R$ {total.toFixed(2)}
                </span>
              </div>

              <button
                className="
                  w-full
                  mt-6
                  bg-green-600
                  text-white
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-green-700
                  transition
                "
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
