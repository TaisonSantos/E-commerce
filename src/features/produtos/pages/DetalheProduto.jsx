import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { AppContext } from "../../../app/providers/AppContext";
import { Header } from "../../../shared/components/Header";

export function DetalheProduto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { todosProdutos, promocoes, adicionarCarrinho } = useContext(AppContext);

  const produto = todosProdutos.find((item) => item.id === Number(id));
  const promocao = promocoes.find((item) => item.id === produto?.id);

  if (!produto) {
    return (
      <div className="min-h-screen">
        <Header />

        <div className="flex min-h-[60dvh] items-center justify-center px-4 text-center sm:min-h-[80vh]">
          <h1 className="text-2xl font-bold sm:text-3xl">Produto não encontrado</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="mx-auto w-full max-w-4xl px-3 py-4 sm:px-5 sm:py-6">
        <button
          onClick={() => navigate("/")}
          className="
            mb-6
            flex
            items-center
            gap-2
            bg-white
            px-4
            py-2
            rounded-lg
            shadow
            hover:bg-gray-100
            transition
            cursor-pointer
          "
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Voltar para Produtos
        </button>

        <div
          className="
            bg-white
            rounded-2xl
            shadow-lg
            overflow-hidden
            grid
            md:grid-cols-2
            gap-4
            p-4
            sm:gap-6
            sm:p-6
            lg:gap-8
          "
        >
          <div className="flex min-h-56 items-center justify-center rounded-xl bg-gray-50 p-4 sm:min-h-80 sm:p-6">
            <img
              src={produto.image}
              alt={produto.title}
              className="
                max-h-44
                w-full
                object-contain
                transition
                duration-300
                sm:max-h-64
                lg:max-h-80
              "
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-3 sm:gap-4">
            <span
              className="
                w-fit
                bg-gray-100
                text-gray-600
                px-3
                py-1
                rounded-full
                text-xs sm:text-sm
              "
            >
              {produto.category}
            </span>

            <h1 className="break-words text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">{produto.title}</h1>

            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              {produto.description}
            </p>

            <div className="border-y py-3 sm:py-4">
              {promocao ? (
                <div>
                  <span className="mb-2 inline-flex rounded-full bg-red-600 px-3 py-1 text-sm font-bold text-white">
                    20% OFF
                  </span>
                  <p className="break-words text-2xl font-bold text-green-600 sm:text-3xl lg:text-4xl">
                    R$ {promocao.price.toFixed(2)}
                  </p>
                  <p className="text-base text-gray-500 line-through">
                    De R$ {promocao.precoOriginal.toFixed(2)}
                  </p>
                </div>
              ) : (
                <p className="break-words text-2xl font-bold text-green-600 sm:text-3xl lg:text-4xl">
                  R$ {produto.price}
                </p>
              )}
            </div>

            <button
              onClick={() => adicionarCarrinho(produto)}
              className="
                bg-green-700
                text-white
                py-3
                rounded-xl
                font-semibold
                text-base
                sm:text-lg
                hover:bg-green-800
                transition
                cursor-pointer
              "
            >
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
