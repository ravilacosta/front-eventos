// src/app/usuario/deletar/page.js
"use client";

import SidebarUsuario from "../../../components/SidebarUsuario";

export default function DeletarUsuarioPage() {
  return (
    <div className="flex">
      <SidebarUsuario />
      <main className="ml-40 p-6 w-full">
        <h1 className="text-3xl font-bold text-purple-900 mb-4">
          Deletar Usuário
        </h1>
        <p>Aqui você pode selecionar um usuário para deletar.</p>
      </main>
    </div>
  );
}
