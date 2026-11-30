import { supabase } from "../../../services/supabase";

function tratarErro(error) {
  if (error) throw error;
}

export async function buscarCarrinho(usuarioId) {
  const { data, error } = await supabase
    .from("itens_carrinho")
    .select("produto_id, titulo, preco, imagem, quantidade")
    .eq("usuario_id", usuarioId);

  tratarErro(error);

  return (data ?? []).map((item) => ({
    id: item.produto_id,
    title: item.titulo,
    price: Number(item.preco),
    image: item.imagem,
    quantidade: item.quantidade,
  }));
}

export async function salvarItensCarrinho(usuarioId, itens) {
  if (itens.length === 0) return;

  const linhas = itens.map((item) => ({
    usuario_id: usuarioId,
    produto_id: item.id,
    titulo: item.title,
    preco: item.price,
    imagem: item.image,
    quantidade: item.quantidade,
  }));

  const { error } = await supabase
    .from("itens_carrinho")
    .upsert(linhas, { onConflict: "usuario_id,produto_id" });

  tratarErro(error);
}

export async function salvarItemCarrinho(usuarioId, item) {
  const { error } = await supabase.from("itens_carrinho").upsert(
    {
      usuario_id: usuarioId,
      produto_id: item.id,
      titulo: item.title,
      preco: item.price,
      imagem: item.image,
      quantidade: item.quantidade,
    },
    { onConflict: "usuario_id,produto_id" },
  );

  tratarErro(error);
}

export async function removerItemCarrinho(usuarioId, produtoId) {
  const { error } = await supabase
    .from("itens_carrinho")
    .delete()
    .eq("usuario_id", usuarioId)
    .eq("produto_id", produtoId);

  tratarErro(error);
}
