import { useState } from "react";
import {SelectFrete} from "./SelectFrete";
import { buscarCep } from "../services/fetchApiCep";

export function BuscarCep() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);

  async function handleBuscarCep() {
    try {
      const dados = await buscarCep(cep);
      setEndereco(dados);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="flex w-full items-center justify-center p-1">
      <div className="w-full max-w-md rounded-2xl bg-white p-3 shadow-lg sm:p-4">
        <h1 className="mb-2 text-xl font-bold text-center sm:text-2xl">
          Calcular Frete
        </h1>

        <div className="flex min-w-0 gap-2 text-black">
          <input
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            type="text"
            placeholder="Digite o CEP"
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-3 !text-black placeholder:!text-gray-500 sm:px-4"
          />

          <button
            onClick={handleBuscarCep}
            className="shrink-0 rounded-lg bg-blue-600 px-3 py-3 font-semibold text-white transition hover:bg-blue-700 sm:px-5"
          >
            Buscar
          </button>
        </div>

        {endereco && (
          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-4">
            <h2 className="font-semibold text-lg mb-3">
              Endereco Encontrado
            </h2>

            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Rua:</span>{" "}
                {endereco.logradouro}
              </p>

              <p>
                <span className="font-semibold">Bairro:</span>{" "}
                {endereco.bairro}
              </p>

              <p>
                <span className="font-semibold">Cidade:</span>{" "}
                {endereco.localidade}
              </p>

              <p>
                <span className="font-semibold">UF:</span> {endereco.uf}
              </p>
            </div>
            <SelectFrete/>
          </div>
        )}
      </div>
    </div>
  );
}
