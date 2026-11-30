import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { supabase } from "../../services/supabase";

import { fetchApi } from "../../features/produtos/services/fetchApiProdutos";
import { Loading } from "../../shared/components/Loading";
import { AppContext } from "./AppContext";

export function AppProvider({ children }) {
  const [frete, setFrete] = useState(0);
  const [produtos, setProduto] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usuario, setUsuario] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [carrinho, setCarrinho] = useState([]);

  const [pesquisa, setPesquisa] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("");

  const categorias = produtos.reduce((acc, produto) => {
    if (!acc.includes(produto.category)) {
      acc.push(produto.category);
    }

    return acc;
  }, []);

  const listaFiltrada = produtos.filter((item) => {
    const correspondePesquisa = item.title
      ?.trim()
      .toLowerCase()
      .includes(pesquisa.toLowerCase());

    const correspondeCategoria =
      !categoriaSelecionada || item.category === categoriaSelecionada;

    return correspondePesquisa && correspondeCategoria;
  });

  function adicionarCarrinho(produto) {
    const produtoExiste = carrinho.find(
      (item) => item.id === produto.id
    );

    if (produtoExiste) {
      const novoCarrinho = carrinho.map((item) => {
        if (item.id === produto.id) {
          return {
            ...item,
            quantidade: item.quantidade + 1,
          };
        }

        return item;
      });

      setCarrinho(novoCarrinho);
    } else {
      setCarrinho((prev) => [
        ...prev,
        {
          ...produto,
          quantidade: 1,
        },
      ]);
    }
    toast.success(`${produto.title} adicionado ao carrinho!`)
  }

  function removerCarrinho(id) {
    const novaLista = carrinho.filter(
      (produto) => produto.id !== id
    );

    setCarrinho(novaLista);
  }

  useEffect(() => {
    if (!authReady) return;

    const chaveCarrinho = `produtosSalvos:${usuario?.id ?? "visitante"}`;
    localStorage.setItem(chaveCarrinho, JSON.stringify(carrinho));
  }, [authReady, carrinho, usuario]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      const usuarioAtual = session?.user ?? null;
      const chaveCarrinho = `produtosSalvos:${usuarioAtual?.id ?? "visitante"}`;

      let carrinhoSalvo = [];
      try {
        const valorSalvo = localStorage.getItem(chaveCarrinho);
        const dadosSalvos = valorSalvo ? JSON.parse(valorSalvo) : [];
        carrinhoSalvo = Array.isArray(dadosSalvos) ? dadosSalvos : [];
      } catch {
        carrinhoSalvo = [];
      }

      setUsuario(usuarioAtual);
      setCarrinho(carrinhoSalvo);
      setAuthReady(true);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const { dados } = await fetchApi();
        setProduto(dados ?? []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    carregarProdutos();
  }, []);

  if (loading || !authReady) {
    return <Loading />;
  }

  return (
    <AppContext.Provider
      value={{
        produtos: listaFiltrada,
        carrinho,
        usuario,
        pesquisa,
        categorias,
        categoriaSelecionada,
        setPesquisa,
        setCategoriaSelecionada,
        adicionarCarrinho,
        removerCarrinho,
        frete,
        setFrete,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
