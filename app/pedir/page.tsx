"use client";
import { useState } from "react";
import Pedido from "../components/classes/Pedido";

export default function PedirPedido() {
  const [createdPedido, setCreatedPedido] = useState<Pedido>(new Pedido());

  const onHandleSolicitarPedido = async () => {
    try {
      const response = await fetch(`http://localhost:5265/api/Pedidos`, {
        method: "POST",
        body: JSON.stringify(createdPedido),
        headers: {
          'Content-Type': "application/json"
        }
      });

      if (response.ok) {
        alert("Pedido solicitado")
        const data = await response.json();
        console.log(data);
        setCreatedPedido(new Pedido())
      } else {
        alert("Falha ao solicitar pedido")
      }
    } catch (e) {
      if (e instanceof Error) {
        alert(e.message)
      }
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-between bg-white dark:bg-black sm:items-start py-32 px-16">
        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-3">
            <label htmlFor="clienteInput">Cliente</label>
            <input
              type="text"
              id="clienteInput"
              className="bg-black dark:bg-white dark:text-black"
              value={createdPedido.cliente}
              onChange={(e) => {
                setCreatedPedido({
                  ...createdPedido,
                  cliente: e.currentTarget.value,
                });
              }}
            />
          </div>
          <div className="flex flex-row gap-3">
            <label htmlFor="produtoInput">Produto</label>
            <input
              type="text"
              id="produtoInput"
              className="bg-black dark:bg-white dark:text-black"
              value={createdPedido.produto}
              onChange={(e) => {
                setCreatedPedido({
                  ...createdPedido,
                  produto: e.currentTarget.value,
                });
              }}
            />
          </div>
          <div className="flex flex-row gap-3">
            <label htmlFor="valorInput">Valor</label>
            <input
              type="number"
              id="valorInput"
              className="bg-black dark:bg-white dark:text-black"
              value={createdPedido.valor}
              onChange={(e) => {
                setCreatedPedido({
                  ...createdPedido,
                  valor: Number(e.currentTarget.value).valueOf(),
                });
              }}
            />
          </div>

          <button
            className="dark:bg-white dark:text-black"
            onClick={() => onHandleSolicitarPedido()}
          >
            Solicitar Pedido
          </button>
        </div>
      </main>
    </div>
  );
}
