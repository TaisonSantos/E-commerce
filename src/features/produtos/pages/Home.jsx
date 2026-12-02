import { Header } from "../../../shared/components/Header";
import { Conteudo } from "../components/Conteudo";
import { FiltroCategorias } from "../components/FiltroCategorias";
import { GaleriaProdutos } from "../components/GaleriaProdutos";

export function Home() {
  return (
    <main>
      <Header />

      <FiltroCategorias />
      <GaleriaProdutos />
      <Conteudo />
    </main>
  );
}
