"use client";

import { useState } from "react";
import axios from "axios";

import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    senha: "",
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
    setErroGeral("");
    setSucesso("");

    try {
      const res = await axios.post("http://localhost:8080/api/v1/auth", form);

      setSucesso("Login realizado com sucesso!");

      // Aqui você pode redirecionar, caso queira:
      // router.push("/"); 
      
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setErroGeral("Credenciais inválidas ou erro inesperado.");
      }
    }
  };

  return (
    <div className="p-25 min-h-screen bg-gradient-to-br from-purple-200 via-purple-100 to-purple-300">
   

      <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-xl">
        <h1 className="text-3xl font-bold text-purple-900 mb-6 text-center">
          Entrar
        </h1>

        {sucesso && (
          <div className="p-3 mb-4 rounded bg-green-200 text-green-800">
            {sucesso}
          </div>
        )}

        {erroGeral && (
          <div className="p-3 mb-4 rounded bg-red-200 text-red-800">
            {erroGeral}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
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
              placeholder="seuemail@exemplo.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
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
              placeholder="********"
            />
            {errors.senha && (
              <p className="text-red-500 text-sm">{errors.senha}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:bg-purple-800 transition"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
