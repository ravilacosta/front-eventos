"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, MapPin, ExternalLink } from "lucide-react";
import SidebarUsuario from "../../../components/SidebarUsuario";


 // IMPORTANTE

export default function EventosPage() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/v1/evento")
      .then((res) => setEventos(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (eventos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-200">
        <p className="text-xl text-purple-700 font-semibold animate-pulse">
          Carregando eventos...
        </p>
      </div>
    );
  }

  const destaque = eventos[0];
  const miniaturas = eventos.slice(1);

  return (
    <div className="flex">
      {/* SIDEBAR LATERAL FIXA */}
      <SidebarUsuario />

      {/* CONTEÚDO PRINCIPAL (deslocado para direita) */}
      <div className="ml-64 w-full min-h-screen bg-gray-50 pt-20 p-6">
        
        <h1 className="text-4xl font-bold text-purple-900 text-center mb-8 drop-shadow-md">
          Eventos
        </h1>

        {/* EVENTO EM DESTAQUE */}
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden hover:shadow-2xl transition-all">
          <img
            src={destaque.linkImagem || "/placeholder.jpg"}
            className="w-full h-80 object-cover"
            alt={destaque.nome}
          />

          <div className="p-6">
            <h2 className="text-3xl font-bold text-purple-900 mb-3">
              {destaque.nome}
            </h2>
            <p className="text-gray-700 mb-4">{destaque.descricao}</p>

            <div className="flex items-center gap-3 text-purple-700 mb-2">
              <Calendar className="w-5 h-5" />
              <span>
                {destaque.dataInicio} → {destaque.dataFinal}
              </span>
            </div>

            <div className="flex items-center gap-3 text-purple-700 mb-4">
              <MapPin className="w-5 h-5" />
              <span>{destaque.local}</span>
            </div>

            {destaque.linkEvento && (
              <a
                href={destaque.linkEvento}
                target="_blank"
                className="inline-flex items-center gap-2 text-purple-900 font-semibold hover:underline"
              >
                Acessar Evento <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* MINIATURAS */}
        <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {miniaturas.map((ev) => (
            <div
              key={ev.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden"
            >
              <img
                src={ev.linkImagem || "/placeholder.jpg"}
                className="w-full h-40 object-cover"
                alt={ev.nome}
              />

              <div className="p-4">
                <h3 className="text-xl font-semibold text-purple-900 mb-2">
                  {ev.nome}
                </h3>

                <div className="flex items-center gap-2 text-purple-700 text-sm mb-1">
                  <Calendar size={16} />
                  <span>{ev.dataInicio}</span>
                </div>

                <div className="flex items-center gap-2 text-purple-700 text-sm mb-2">
                  <MapPin size={16} />
                  <span>{ev.local}</span>
                </div>

                {ev.linkEvento && (
                  <a
                    href={ev.linkEvento}
                    target="_blank"
                    className="text-purple-800 font-medium hover:underline text-sm flex items-center gap-1"
                  >
                    Ver mais <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
