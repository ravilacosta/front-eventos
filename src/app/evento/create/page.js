"use client";

import { useState } from "react";
import axios from "axios";
import { Calendar, Image, Link as LinkIcon, MapPin, FileText, Tag } from "lucide-react";

export default function CreateEventoPage() {
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    tipo: "",
    local: "",
    dataInicio: "",
    dataFinal: "",
    linkEvento: "",
    linkImagem: ""
  });

  const [errors, setErrors] = useState({});
  const [sucesso, setSucesso] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null }); // limpa erro ao editar
  };

  const formatDateTime = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    return `${day}/${month}/${year} ${hour}:${minute}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSucesso("");

    try {
      const payload = {
        ...form,
        dataInicio: formatDateTime(form.dataInicio),
        dataFinal: formatDateTime(form.dataFinal)
      };

      const res = await axios.post("http://localhost:8080/api/v1/evento", payload);

      setSucesso("Evento cadastrado com sucesso!");
      setForm({
        nome: "",
        descricao: "",
        tipo: "",
        local: "",
        dataInicio: "",
        dataFinal: "",
        linkEvento: "",
        linkImagem: ""
      });
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    }
  };

  return (
    <div className="pt-25 min-h-screen bg-gradient-to-br from-purple-200 via-purple-100 to-purple-300">

      <div className="max-w-3xl mx-auto p-8 bg-white rounded-xl shadow-xl">
        <h1 className="text-3xl font-bold text-purple-900 mb-6">Cadastrar Evento</h1>

        {sucesso && (
          <div className="p-3 mb-4 rounded bg-green-200 text-green-800">
            {sucesso}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Nome */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <FileText size={18} /> Nome do Evento
            </label>
            <input
              type="text"
              name="nome"
              maxLength={150}
              value={form.nome}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.nome ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.nome && <p className="text-red-500 text-sm">{errors.nome}</p>}
          </div>

          {/* Descrição */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <FileText size={18} /> Descrição
            </label>
            <textarea
              name="descricao"
              maxLength={500}
              value={form.descricao}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.descricao ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.descricao && <p className="text-red-500 text-sm">{errors.descricao}</p>}
          </div>

          {/* Tipo */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <Tag size={18} /> Tipo do Evento
            </label>
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.tipo ? "border-red-500" : "border-purple-300"
              }`}
            >
              <option value="">Selecione...</option>
              <option value="CONGRESSO">Congresso</option>
              <option value="TREINAMENTO">Treinamento</option>
              <option value="WORKSHOP">Workshop</option>
              <option value="IMERSÃO">Imersão</option>
              <option value="HACkATON">Hackaton</option>
              <option value="STARTUP">Startup</option>
             
            </select>
            {errors.tipo && <p className="text-red-500 text-sm">{errors.tipo}</p>}
          </div>

          {/* Local */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <MapPin size={18} /> Local
            </label>
            <input
              type="text"
              name="local"
              maxLength={150}
              value={form.local}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.local ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.local && <p className="text-red-500 text-sm">{errors.local}</p>}
          </div>

          {/* Data Início */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <Calendar size={18} /> Data de Início
            </label>
            <input
              type="datetime-local"
              name="dataInicio"
              value={form.dataInicio}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.dataInicio ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.dataInicio && <p className="text-red-500 text-sm">{errors.dataInicio}</p>}
          </div>

          {/* Data Final */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <Calendar size={18} /> Data de Finalização
            </label>
            <input
              type="datetime-local"
              name="dataFinal"
              value={form.dataFinal}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.dataFinal ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.dataFinal && <p className="text-red-500 text-sm">{errors.dataFinal}</p>}
          </div>

          {/* Link do Evento */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <LinkIcon size={18} /> Link do Evento
            </label>
            <input
              type="text"
              name="linkEvento"
              value={form.linkEvento}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-lg border border-purple-300"
            />
          </div>

          {/* Link da Imagem */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <Image size={18} /> Link da Imagem
            </label>
            <input
              type="text"
              name="linkImagem"
              value={form.linkImagem}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-lg border border-purple-300"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:bg-purple-800 transition"
          >
            Cadastrar Evento
          </button>
        </form>
      </div>
    </div>
  );
}
