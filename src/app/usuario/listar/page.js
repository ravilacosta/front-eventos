// src/app/usuario/listar/page.js
"use client";

import SidebarUsuario from "../../../components/SidebarUsuario";

export default function ListarUsuariosPage() {
  return (
    <div className="flex">
      <SidebarUsuario />
      <main className="ml-40 p-6 w-full">
        <h1 className="text-3xl font-bold text-purple-900 mb-4">
          Listar Usuários
        </h1>
        <p>Aqui você pode exibir a lista de usuários cadastrados.</p>
      </main>
    </div>
  );
}
