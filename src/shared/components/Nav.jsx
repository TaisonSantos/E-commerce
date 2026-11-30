import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AppContext } from "../../app/providers/AppContext";
import { logout } from "../../features/autenticacao/services/auth";

export function Nav() {
  const [aberto, setAberto] = useState(false);
  const [saindo, setSaindo] = useState(false);
  const navigate = useNavigate();

  const { carrinho, usuario } = useContext(AppContext);

  const quantidadeTotal = carrinho.reduce((acc, item) => {
    return acc + item.quantidade;
  }, 0);

  async function handleLogout() {
    if (saindo) return;

    setSaindo(true);
    try {
      await logout();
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
      <button onClick={() => setAberto(!aberto)} className="md:hidden">
        <span className="material-symbols-outlined text-3xl">menu</span>
      </button>

      <div className="hidden md:flex gap-5 items-center">
        {usuario ? (
          <div className="flex items-center gap-2">
            <div
              className="flex max-w-56 items-center gap-2"
              title={usuario.email}
              aria-label={`Usuário conectado: ${usuario.email}`}
            >
              <span className="truncate text-sm">{usuario.email}</span>
              <span className="material-symbols-outlined">person</span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={saindo}
              className="rounded-md px-2 py-1 text-sm font-medium text-red-800 hover:bg-red-50 disabled:opacity-60"
            >
              {saindo ? "Saindo..." : "Sair"}
            </button>
          </div>
        ) : (
          <Link to="/login" aria-label="Entrar">
            <span className="material-symbols-outlined">person</span>
          </Link>
        )}

        <Link to="/">
          <span className="material-symbols-outlined">home</span>
        </Link>

        <Link to="/carrinho" className="relative">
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
          className="
            absolute
            right-0
            top-12
            flex
            flex-col
            bg-white
            shadow-lg
            p-4
            rounded
            gap-4
            md:hidden
            z-50
          "
        >
          <Link to="/" onClick={() => setAberto(false)}>
            <span className="material-symbols-outlined">home</span>
          </Link>

          {usuario ? (
            <div className="flex flex-col gap-3">
              <div
                className="flex max-w-64 items-center gap-2"
                title={usuario.email}
                aria-label={`Usuário conectado: ${usuario.email}`}
              >
                <span className="truncate text-sm">{usuario.email}</span>
                <span className="material-symbols-outlined">person</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={saindo}
                className="rounded-md px-2 py-1 text-left text-sm font-medium text-red-800 hover:bg-red-50 disabled:opacity-60"
              >
                {saindo ? "Saindo..." : "Sair da conta"}
              </button>
            </div>
          ) : (
            <Link to="/login" onClick={() => setAberto(false)} aria-label="Entrar">
              <span className="material-symbols-outlined">person</span>
            </Link>
          )}

          <Link
            to="/carrinho"
            className="relative"
            onClick={() => setAberto(false)}
          >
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
      )}
    </nav>
  );
}
