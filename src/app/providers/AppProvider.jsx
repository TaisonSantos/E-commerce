import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

import { logout as apiLogout } from "../../features/autenticacao/services/auth";
import {
  buscarCarrinho,
  removerItemCarrinho,
  salvarItemCarrinho,
  salvarItensCarrinho,
} from "../../features/carrinho/services/carrinhoService";
import { fetchApi } from "../../features/produtos/services/fetchApiProdutos";
import { Loading } from "../../shared/components/Loading";
import { supabase } from "../../services/supabase";
import { AppContext } from "./AppContext";

function lerCarrinhoLocal(usuarioId) {
  const chave = `produtosSalvos:${usuarioId ?? "visitante"}`;

  try {
    const valorSalvo = localStorage.getItem(chave);
    const dadosSalvos = valorSalvo ? JSON.parse(valorSalvo) : [];
    return Array.isArray(dadosSalvos) ? dadosSalvos : [];
  } catch {
    return [];
  }
}

function selecionarPromocoes(listaProdutos) {
  const quantidadeOfertas = Math.min(3, listaProdutos.length);
  let produtosSelecionados = [];

  try {
    const idsSalvos = JSON.parse(sessionStorage.getItem("produtosEmOferta") || "[]");
    if (Array.isArray(idsSalvos) && idsSalvos.length === quantidadeOfertas) {
      produtosSelecionados = idsSalvos
        .map((id) => listaProdutos.find((produto) => produto.id === id))
        .filter(Boolean);
    }
  } catch {
    produtosSelecionados = [];
  }

  if (produtosSelecionados.length !== quantidadeOfertas) {
    const embaralhados = [...listaProdutos];
    for (let i = embaralhados.length - 1; i > 0; i -= 1) {
      const indiceAleatorio = Math.floor(Math.random() * (i + 1));
      [embaralhados[i], embaralhados[indiceAleatorio]] = [
        embaralhados[indiceAleatorio],
        embaralhados[i],
      ];
    }
    produtosSelecionados = embaralhados.slice(0, quantidadeOfertas);

    try {
      sessionStorage.setItem(
        "produtosEmOferta",
        JSON.stringify(produtosSelecionados.map((produto) => produto.id)),
      );
    } catch {
      // As ofertas continuam disponíveis mesmo quando o navegador bloqueia o armazenamento.
    }
  }

  return produtosSelecionados.map((produto) => ({
    ...produto,
    precoOriginal: Number(produto.price),
    price: Number((Number(produto.price) * 0.8).toFixed(2)),
    desconto: 20,
  }));
}

export function AppProvider({ children }) {
  const [frete, setFrete] = useState(0);
  const [produtos, setProduto] = useState([]);
  const [promocoes, setPromocoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [carrinho, setCarrinho] = useState([]);
  const [carrinhoLoading, setCarrinhoLoading] = useState(true);
  const userIdRef = useRef(undefined);

  const [pesquisa, setPesquisa] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("");

  const categorias = produtos.reduce((acc, produto) => {
    if (!acc.includes(produto.category)) acc.push(produto.category);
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
    const promocao = promocoes.find((item) => item.id === produto.id);
    const produtoParaAdicionar = promocao
      ? { ...produto, price: promocao.price, precoOriginal: promocao.precoOriginal }
      : produto;
    const itemAtual = carrinho.find((item) => item.id === produto.id);
    const novoCarrinho = itemAtual
      ? carrinho.map((item) =>
          item.id === produto.id
            ? { ...produtoParaAdicionar, quantidade: item.quantidade + 1 }
            : item,
        )
      : [...carrinho, { ...produtoParaAdicionar, quantidade: 1 }];
    const itemSalvo = novoCarrinho.find((item) => item.id === produto.id);

    setCarrinho(novoCarrinho);
    if (user) {
      salvarItemCarrinho(user.id, itemSalvo).catch((error) => {
        toast.error(`Não foi possível sincronizar o carrinho: ${error.message}`);
      });
    }
    toast.success(`${produto.title} adicionado ao carrinho!`);
  }

  function removerCarrinho(id) {
    setCarrinho((itensAtuais) =>
      itensAtuais.filter((produto) => produto.id !== id),
    );

    if (user) {
      removerItemCarrinho(user.id, id).catch((error) => {
        toast.error(`Não foi possível sincronizar a remoção: ${error.message}`);
      });
    }
  }

  function alterarQuantidadeCarrinho(id, variacao) {
    const itemAtual = carrinho.find((item) => item.id === id);
    if (!itemAtual) return;

    const quantidade = itemAtual.quantidade + variacao;
    if (quantidade < 1) {
      removerCarrinho(id);
      return;
    }

    const itemAtualizado = { ...itemAtual, quantidade };
    setCarrinho((itensAtuais) =>
      itensAtuais.map((item) => item.id === id ? itemAtualizado : item),
    );

    if (user) {
      salvarItemCarrinho(user.id, itemAtualizado).catch((error) => {
        toast.error(`Não foi possível sincronizar a quantidade: ${error.message}`);
      });
    }
  }

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const usuarioAtual = session?.user ?? null;
        const novoId = usuarioAtual?.id ?? null;

        if (userIdRef.current !== novoId) {
          userIdRef.current = novoId;
          setCarrinhoLoading(true);
        }

        setUser(usuarioAtual);
        setAuthReady(true);
      },
    );

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!authReady) return undefined;

    let ativo = true;
    const usuarioId = user?.id ?? null;
    setCarrinhoLoading(true);

    async function carregarCarrinho() {
      if (!usuarioId) {
        if (ativo) {
          setCarrinho(lerCarrinhoLocal(null));
          setCarrinhoLoading(false);
        }
        return;
      }

      try {
        const itensRemotos = await buscarCarrinho(usuarioId);
        if (!ativo) return;

        if (itensRemotos.length > 0) {
          setCarrinho(itensRemotos);
        } else {
          // Importa para a conta apenas o carrinho local que já tinha o ID dela.
          const itensLocais = lerCarrinhoLocal(usuarioId);
          if (itensLocais.length > 0) {
            await salvarItensCarrinho(usuarioId, itensLocais);
            if (!ativo) return;
          }
          setCarrinho(itensLocais);
        }
      } catch (error) {
        if (!ativo) return;
        setCarrinho(lerCarrinhoLocal(usuarioId));
        toast.error(`Não foi possível carregar o carrinho da conta: ${error.message}`);
      } finally {
        if (ativo) setCarrinhoLoading(false);
      }
    }

    carregarCarrinho();

    return () => {
      ativo = false;
    };
  }, [authReady, user?.id]);

  useEffect(() => {
    if (!authReady || carrinhoLoading) return;

    const chaveCarrinho = `produtosSalvos:${user?.id ?? "visitante"}`;
    localStorage.setItem(chaveCarrinho, JSON.stringify(carrinho));
  }, [authReady, carrinho, carrinhoLoading, user?.id]);

  useEffect(() => {
    async function carregarPerfil() {
      if (!user) {
        setProfile(null);
        return;
      }

      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("nome, email")
          .eq("id", user.id)
          .single();

        if (error) throw error;
        setProfile(data);
      } catch {
        setProfile({
          nome: user.user_metadata?.nome || "",
          email: user.email || "",
        });
      }
    }

    carregarPerfil();
  }, [user]);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const { dados } = await fetchApi();
        const produtosCarregados = dados ?? [];
        setProduto(produtosCarregados);
        setPromocoes(selecionarPromocoes(produtosCarregados));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    carregarProdutos();
  }, []);

  async function logout() {
    try {
      await apiLogout();
      toast.success("Sessão encerrada!");
    } catch (error) {
      toast.error(`Erro ao fazer logout: ${error.message}`);
    }
  }

  if (loading || !authReady || carrinhoLoading) return <Loading />;

  return (
    <AppContext.Provider
      value={{
        produtos: listaFiltrada,
        todosProdutos: produtos,
        promocoes,
        carrinho,
        pesquisa,
        categorias,
        categoriaSelecionada,
        setPesquisa,
        setCategoriaSelecionada,
        adicionarCarrinho,
        removerCarrinho,
        alterarQuantidadeCarrinho,
        frete,
        setFrete,
        user,
        profile,
        logout,
        authReady,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
