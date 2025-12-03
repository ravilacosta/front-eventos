"use client";

import { useState } from "react";
import axios from "axios";
import { Mail, Lock, User, Calendar } from "lucide-react";
import SidebarUsuario from "../components/SidebarUsuario";
;


export default function CadastroUsuarioPage() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    cpf: "",
    telefone: "",
    tipo: "",
    dataNascimento: "",
  });

  const [errors, setErrors] = useState({});
  const [sucesso, setSucesso] = useState("");
  const [erroGeral, setErroGeral] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSucesso("");
    setErroGeral("");

    try {
      await axios.post("http://localhost:8080/api/v1/usuario", form);

      setSucesso("Usuário cadastrado com sucesso!");
      setForm({
        nome: "",
        email: "",
        senha: "",
        cpf: "",
        telefone: "",
        tipo: "",
        dataNascimento: "",
      });
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setErroGeral("Erro ao cadastrar usuário.");
      }
    }
  };

  return (
    <div className="pt-25 min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-xl">
        <h1 className="text-3xl font-bold text-purple-900 mb-6 text-center">
          Cadastrar Usuário
        </h1>

        {sucesso && (
          <div className="p-3 mb-4 rounded bg-green-200 text-green-800">{sucesso}</div>
        )}

        {erroGeral && (
          <div className="p-3 mb-4 rounded bg-red-200 text-red-800">{erroGeral}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nome */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <User size={18} /> Nome
            </label>
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.nome ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.nome && <p className="text-red-500 text-sm">{errors.nome}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <Mail size={18} /> Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.email ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          {/* Senha */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <Lock size={18} /> Senha
            </label>
            <input
              type="password"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.senha ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.senha && <p className="text-red-500 text-sm">{errors.senha}</p>}
          </div>

          {/* CPF */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              CPF
            </label>
            <input
              type="text"
              name="cpf"
              value={form.cpf}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.cpf ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.cpf && <p className="text-red-500 text-sm">{errors.cpf}</p>}
          </div>

          {/* Telefone */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              Telefone
            </label>
            <input
              type="text"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.telefone ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.telefone && <p className="text-red-500 text-sm">{errors.telefone}</p>}
          </div>

          {/* Tipo */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              Tipo de Usuário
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
              <option value="CLIENTE">Cliente</option>
              <option value="ORGANIZADOR">Organizador</option>
              <option value="ADMINISTRADOR">Administrador</option>
            </select>
            {errors.tipo && <p className="text-red-500 text-sm">{errors.tipo}</p>}
          </div>

          {/* Data de nascimento */}
          <div>
            <label className="font-medium text-purple-900 flex items-center gap-2">
              <Calendar size={18} /> Data de Nascimento
            </label>
            <input
              type="date"
              name="dataNascimento"
              value={form.dataNascimento}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-lg border ${
                errors.dataNascimento ? "border-red-500" : "border-purple-300"
              }`}
            />
            {errors.dataNascimento && (
              <p className="text-red-500 text-sm">{errors.dataNascimento}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:bg-purple-800 transition"
          >
            Cadastrar Usuário
          </button>
        </form>
      </div>
    </div>
  );
}
