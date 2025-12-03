/// src/components/SidebarUsuario.jsx
"use client";

import Link from "next/link";
import { Home, PlusCircle, UserPlus, Search, Trash2 } from "lucide-react";

export default function SidebarUsuario() {
  return (
    <aside className="fixed left-0 top-0 w-40 h-screen bg-purple-100 p-3 shadow-md flex flex-col gap-3">
      
      <h2 className="text-purple-900 font-bold text-xl mb-3">Usuário</h2>
      
      <Link
        href="/usuario/listar"
        className="flex items-center gap-2 text-purple-800 hover:text-purple-900"
      >
        <Home size={18} /> Listar Usuários
      </Link>

      <Link
        href="/usuario/create"
        className="flex items-center gap-2 text-purple-800 hover:text-purple-900"
      >
        <PlusCircle size={18} /> Cadastrar Usuário
      </Link>

      <Link
        href="/usuario/pesquisar"
        className="flex items-center gap-2 text-purple-800 hover:text-purple-900"
      >
        <Search size={18} /> Pesquisar Usuário
      </Link>

      <Link
        href="/usuario/deletar"
        className="flex items-center gap-2 text-purple-800 hover:text-purple-900"
      >
        <Trash2 size={18} /> Deletar Usuário
      </Link>

    </aside>
  );
}
