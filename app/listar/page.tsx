"use client";
import { useEffect, useState } from "react";
import Pedido from "../components/classes/Pedido";
import { Status } from "../components/enums/Status";

export default function PedirPedido() {
  const [listPedidos, setListPedidos] = useState<Pedido[]>([]);

  const handleGetPedidos = async () => {
    try {
      const response = await fetch("http://localhost:5265/api/Pedidos", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setListPedidos(data);
      } else {
        alert("Falha ao pegar pedidos");
      }
    } catch (e) {
      if (e instanceof Error) {
        alert(e.message);
      }
    }
  };

  useEffect(() => {
    handleGetPedidos();
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white dark:bg-black">
      <div className="flex flex-col gap-3">
        {listPedidos.map((p) => {
          return (
            <div key={(p.id as number).toString()} className="flex flex-row gap-3">
              <p>{p.id}</p>
              <p>{p.cliente}</p>
              <p>{p.produto}</p>
              <p>{p.valor}</p>
              <p>{Status[p.status as number]}</p>
              <p>{p.dataCriacao?.toString()}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
