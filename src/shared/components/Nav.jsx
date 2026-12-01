import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AppContext } from "../../app/providers/AppContext";
import { logout as apiLogout } from "../../features/autenticacao/services/auth";

export function Nav() {
  const [aberto, setAberto] = useState(false);
  const [saindo, setSaindo] = useState(false);
  const navigate = useNavigate();

  const { carrinho, user } = useContext(AppContext);

  const quantidadeTotal = carrinho.reduce((acc, item) => {
    return acc + item.quantidade;
  }, 0);

  async function handleLogout() {
    if (saindo) return;

    setSaindo(true);
    try {
      await apiLogout();
      setAberto(false);
      toast.success("Você saiu da sua conta.");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Não foi possível sair da conta.");
    } finally {
      setSaindo(false);
    }
  }

  return (
    <nav className="relative">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-900 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800 md:hidden"
      >
        <span className="material-symbols-outlined text-3xl">menu</span>
      </button>

      <div className="hidden items-center gap-3 md:flex lg:gap-5">
        {user ? (
          <div className="flex items-center gap-2">
            <div className="flex max-w-32 min-w-0 items-center gap-1 text-sm font-semibold text-gray-700 lg:max-w-64" title={user.email}>
              <span className="material-symbols-outlined" aria-hidden="true">mail</span>
              <span className="truncate">{user.email}</span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={saindo}
              className="text-red-600 hover:text-red-800 transition cursor-pointer flex items-center disabled:opacity-60"
              title="Sair"
            >
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        ) : (
          <Link to="/login" title="Fazer Login" aria-label="Fazer login" className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/20">
            <span className="material-symbols-outlined">person</span>
          </Link>
        )}

        <Link to="/" aria-label="Início" title="Início" className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/20">
          <span className="material-symbols-outlined">home</span>
        </Link>

        <Link to="/carrinho" aria-label={`Carrinho, ${quantidadeTotal} itens`} title="Carrinho" className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/20">
          <span className="material-symbols-outlined">shopping_cart</span>

          <span
            className="
              absolute
              -top-2
              -right-2
              bg-red-600
              rounded-full
              text-white
              text-xs
              min-w-[18px]
              h-[18px]
              flex
              items-center
              justify-center
              px-1
            "
          >
            {quantidadeTotal}
          </span>
        </Link>
      </div>

      {aberto && (
        <div
          id="menu-mobile"
          className="
            absolute
            right-0
            top-full
            mt-2
            flex
            w-72
            max-w-[calc(100vw-1.5rem)]
            flex-col
            bg-white
            shadow-lg
            p-3
            rounded-xl
            gap-2
            md:hidden
            z-50
          "
        >
          {user && (
            <span className="min-w-0 border-b px-2 pb-3 text-xs font-semibold text-gray-600">
              <span className="flex min-w-0 items-center gap-1" title={user.email}>
                <span className="material-symbols-outlined" aria-hidden="true">mail</span>
                <span className="truncate">{user.email}</span>
              </span>
            </span>
          )}

          <Link to="/" onClick={() => setAberto(false)} className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-gray-800 hover:bg-gray-100">
            <span className="material-symbols-outlined" aria-hidden="true">home</span>
            <span>Início</span>
          </Link>

          {user ? (
            <button
              onClick={() => {
                handleLogout();
              }}
              disabled={saindo}
              className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-left text-red-700 transition hover:bg-red-50 disabled:opacity-60"
            >
              <span className="material-symbols-outlined" aria-hidden="true">logout</span>
              <span>{saindo ? "Saindo..." : "Sair da conta"}</span>
            </button>
          ) : (
            <Link to="/login" onClick={() => setAberto(false)} className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-gray-800 hover:bg-gray-100">
              <span className="material-symbols-outlined" aria-hidden="true">person</span>
              <span>Entrar ou criar conta</span>
            </Link>
          )}

          <Link
            to="/carrinho"
            className="relative flex min-h-11 items-center gap-3 rounded-lg px-2 text-gray-800 hover:bg-gray-100"
            onClick={() => setAberto(false)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">shopping_cart</span>
            <span>Carrinho</span>

            <span
              className="
                ml-auto
                bg-red-600
                rounded-full
                text-white
                text-xs
                min-w-[18px]
                h-[18px]
                flex
                items-center
                justify-center
                px-1
              "
            >
              {quantidadeTotal}
            </span>
          </Link>
        </div>
      )}
    </nav>
  );
}
