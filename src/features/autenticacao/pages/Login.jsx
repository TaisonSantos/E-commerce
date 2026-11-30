import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Banner } from "../../../shared/components/Banner";
import { login } from "../services/auth";

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    senha: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    if (isLoading) return;

    try {
      if (!form.email || !form.senha) {
        toast.warn("Preencha email e senha.");
        return;
      }

      setIsLoading(true);
      await login(form.email, form.senha);

      setForm({
        email: "",
        senha: "",
      });

      toast.success("Login realizado!");
      const destino = location.state?.from;
      navigate(
        destino
          ? `${destino.pathname}${destino.search}${destino.hash}`
          : "/",
        { replace: true },
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Banner />

      <form
        onSubmit={handleSubmit}
        className="
          w-full
          md:w-1/2
          min-h-screen
          flex
          flex-col
          justify-center
          items-center
          gap-5
          px-6
          bg-[var(--color-light)]
          relative
        "
      >
        <h1 className="text-3xl font-bold mb-5">Login</h1>

        <div className="flex flex-col w-full max-w-sm">
          <label htmlFor="email" className="mb-1">
            Email
          </label>

          <input
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            value={form.email}
            type="email"
            id="email"
            placeholder="Digite seu email"
            className="
              border
              p-3
              rounded-lg
              outline-none
              focus:border-green-600
            "
          />
        </div>

        <div className="flex flex-col w-full max-w-sm">
          <label htmlFor="senha" className="mb-1">
            Senha
          </label>

          <input
            onChange={(e) =>
              setForm({
                ...form,
                senha: e.target.value,
              })
            }
            value={form.senha}
            type="password"
            id="senha"
            placeholder="Digite sua senha"
            className="
              border
              p-3
              rounded-lg
              outline-none
              focus:border-green-600
            "
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="
            w-full
            max-w-sm
            bg-green-700
            text-white
            p-3
            rounded-lg
            hover:bg-green-800
            transition
            disabled:cursor-wait
            disabled:opacity-75
          "
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Entrando...
            </span>
          ) : "Entrar"}
        </button>

        <span className="text-gray-700">ou</span>

        <Link
          to="/cadastro"
          className="
            w-full
            max-w-sm
            border
            border-green-700
            text-green-700
            p-3
            rounded-lg
            hover:bg-green-700
            hover:text-white
            transition
            text-center
          "
        >
          Cadastrar
        </Link>

        <a
          href="#footer"
          className="hidden md:flex items-center gap-2 absolute bottom-5 rounded-full border border-green-800/30 bg-white/80 px-5 py-3 font-semibold text-green-900 shadow-md transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800"
        >
          Mais opções e contato <span aria-hidden="true">↓</span>
        </a>
      </form>
    </div>
  );
}
