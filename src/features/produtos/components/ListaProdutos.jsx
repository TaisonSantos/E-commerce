import { useContext } from "react";

import { AppContext } from "../../../app/providers/AppContext";
import { Card } from "./Card";

export function ListaProdutos() {
  const { produtos } = useContext(AppContext);

  return (
    <div
      className="
        grid
        grid-cols-1
        min-[390px]:grid-cols-2
        sm:grid-cols-3
        lg:grid-cols-4
        gap-3
        p-3
        sm:gap-5
        sm:p-5
      "
    >
      {produtos.map((produto) => (
        <Card key={produto.id} produto={produto} />
      ))}
    </div>
  );
}
