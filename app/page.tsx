import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-between bg-white dark:bg-black sm:items-start py-32 px-16">
        <div className="w-full flex flex-row">
          <div className="w-full flex flex-col items-center">
            <label htmlFor="buttonCriarPedido">Fazer pedido</label>
            <Link href="/pedir">Clique Aqui</Link>
          </div>
          <div className="w-full flex flex-col items-center">
            <label htmlFor="buttonListarPedidos">Listar pedidos</label>
            <Link href="/listar">Clique Aqui</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
