import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { AppContext } from "../../../app/providers/AppContext";
import { Header } from "../../../shared/components/Header";

export function DetalheProduto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { produtos, adicionarCarrinho } = useContext(AppContext);

  const produto = produtos.find((item) => item.id === Number(id));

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

      <div className="mx-auto w-full max-w-5xl px-3 py-4 sm:px-5 sm:py-6">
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
            gap-5
            p-4
            sm:gap-8
            sm:p-6
            lg:gap-10
          "
        >
          <div className="flex items-center justify-center">
            <img
              src={produto.image}
              alt={produto.title}
              className="
                max-h-[300px]
                w-full
                object-contain
                transition
                duration-300
                sm:max-h-[450px]
              "
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-4 sm:gap-5">
            <span
              className="
                w-fit
                bg-gray-100
                text-gray-600
                px-3
                py-1
                rounded-full
                text-sm
              "
            >
              {produto.category}
            </span>

            <h1 className="break-words text-2xl font-bold sm:text-3xl lg:text-4xl">{produto.title}</h1>

            <p className="text-gray-600 leading-relaxed">
              {produto.description}
            </p>

            <div className="border-y py-5">
              <p className="break-words text-3xl font-bold text-green-600 sm:text-4xl lg:text-5xl">
                R$ {produto.price}
              </p>
            </div>

            <button
              onClick={() => adicionarCarrinho(produto)}
              className="
                bg-green-700
                text-white
                py-4
                rounded-xl
                font-semibold
                text-lg
                sm:text-xl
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
