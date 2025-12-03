// src/app/usuario/pesquisar/page.js
"use client";

import SidebarUsuario from "../../../components/SidebarUsuario";

export default function PesquisarUsuarioPage() {
  return (
    <div className="flex">
      <SidebarUsuario />
      <main className="ml-40 p-6 w-full">
        <h1 className="text-3xl font-bold text-purple-900 mb-4">
          Pesquisar Usuário
        </h1>
        <p>Aqui você pode pesquisar usuários pelo nome, email ou CPF.</p>
      </main>
    </div>
  );
}
