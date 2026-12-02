import { useContext } from "react";
import { Link } from "react-router-dom";



import { AppContext } from "../../../app/providers/AppContext";

export function Card({ produto }) {
  const { adicionarCarrinho, promocoes } = useContext(AppContext);
 
  const {
    title: nome,
    price: preco,
    description: descricao,
    category: categoria,
    image: img,
  } = produto;
  const promocao = promocoes.find((item) => item.id === produto.id);

  return (
    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        h-full
        min-w-0
        p-3
        sm:p-4
        flex
        flex-col
        gap-3
        transition
        duration-300
      "
    >
      <Link to={`/produto/${produto.id}`} className="block min-w-0">
        <div className="flex h-32 justify-center sm:h-40">
          <img src={img} alt={nome} className="h-full max-w-full object-contain" />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
          <h2 className="line-clamp-2 break-words text-sm font-bold sm:text-base">{nome}</h2>

          <p className="text-xs capitalize text-gray-500 sm:text-sm">{categoria}</p>

          <p className="line-clamp-3 text-xs text-gray-700 sm:text-sm">{descricao}</p>

          {promocao ? (
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">20% OFF</span>
              <p className="break-words text-xl font-bold text-green-600 sm:text-2xl">
                R$ {promocao.price.toFixed(2)}
              </p>
              <p className="text-sm text-gray-500 line-through">R$ {preco}</p>
            </div>
          ) : (
            <p className="break-words text-xl font-bold text-green-600 sm:text-2xl">R$ {preco}</p>
          )}
        </div>
      </Link>

      <div className="flex gap-1 mt-auto">
        <button
          type="button"
          className="
            flex-1
            bg-green-700
            text-white
            min-w-0
            px-2
            py-2
            text-sm
            sm:text-base
            rounded-lg
            hover:bg-green-800
            transition
            font-medium
            cursor-pointer
          "
        >
          Comprar
        </button>

        <button
          onClick={() => adicionarCarrinho(produto)}
          type="button"
          className="
            flex
            items-center
            justify-center
            h-11
            w-11
            shrink-0
            rounded-lg
            bg-blue-600
            text-white
            hover:bg-blue-700
            transition
            cursor-pointer
          "
          title="Adicionar ao carrinho"
          aria-label={`Adicionar ${nome} ao carrinho`}
        >
          <span className="material-symbols-outlined">
            shopping_cart_checkout
          </span>
        </button>
      </div>
    </div>
  );
}
