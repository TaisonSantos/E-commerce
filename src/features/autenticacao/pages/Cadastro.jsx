import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Banner } from "../../../shared/components/Banner";
import { cadastrar } from "../services/auth";

export function Cadastro() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
      nome: "",
      email: "",
      senha: "",
    });

    async function handleSubmit(e) {
      e.preventDefault();

      try {
        if (!form.nome || !form.email || !form.senha) {
          toast.warn("Preencha nome, email e senha.");
          return;
        }

        await cadastrar(form.email, form.senha, form.nome);

        setForm({
          nome: "",
          email: "",
          senha: "",
        });

        toast.success("Cadastro feito! Verifique seu email para confirmar a conta.");
        navigate("/login");
      } catch (error) {
        toast.error(error.message);
      }
    }

    return (
    <div className="flex min-h-dvh flex-col md:min-h-screen md:flex-row">
        <Banner />

        <form
          onSubmit={handleSubmit}
          className="
            w-full
            md:w-1/2
          min-h-dvh
          relative
            flex
            flex-col
            justify-center
            items-center
            gap-5
          px-4
          py-10
          sm:px-6
          md:min-h-screen
            bg-[var(--color-light)]
          "
        >
          <h1 className="mb-5 text-3xl font-bold">Cadastro</h1>

          <div className="flex flex-col w-full max-w-sm">
            <label htmlFor="nome" className="mb-1">
              Nome
            </label>

            <input
              onChange={(e) =>
                setForm({
                  ...form,
                  nome: e.target.value,
                })
              }
              value={form.nome}
              type="text"
              id="nome"
              placeholder="Digite seu nome"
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
            className="
              w-full
              max-w-sm
              bg-green-700
              text-white
              p-3
              rounded-lg
              hover:bg-green-800
              transition
            "
          >
            Cadastrar
          </button>

          <span className="text-gray-700">Ja possui uma conta?</span>

          <Link
            to="/login"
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
            Fazer Login
          </Link>

        <a
          href="#footer"
          className="mt-1 inline-flex items-center gap-2 rounded-full border border-green-800/30 bg-white/80 px-4 py-2 text-sm font-semibold text-green-900 shadow-md transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800 md:absolute md:bottom-3 md:mt-0 md:px-5 md:py-3"
        >
          Mais opções e contato <span aria-hidden="true">↓</span>
        </a>
        </form>
      </div>
    );
}
