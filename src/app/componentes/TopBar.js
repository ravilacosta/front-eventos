"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Home, PlusCircle, LogIn } from "lucide-react";

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 
        ${scrolled ? "backdrop-blur-md bg-purple-300 shadow-lg" : "bg-purple-200"}`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* LEFT - LOGO + CADASTRAR EVENTO */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <Home className="w-6 h-6 text-purple-900 group-hover:scale-110 transition" />
            <span className="text-xl font-bold text-purple-900">
              Events Manager
            </span>
          </Link>

          {/* Botão "Cadastrar Evento" ao lado do logo */}
          <Link
            href="/evento/create"
            className="flex items-center gap-2 bg-purple-700 text-white px-4 py-2 rounded-lg shadow-md hover:bg-purple-800 transition"
          >
            <PlusCircle size={18} /> Cadastrar Evento
          </Link>
        </div>

        {/* RIGHT - LOGIN */}
        <Link
          href="/login"
          className="flex items-center gap-2 text-purple-900 bg-white px-4 py-2 rounded-lg shadow-md border border-purple-300 hover:shadow-xl transition"
        >
          <LogIn size={18} /> Entrar
        </Link>

      </div>
    </header>
  );
}

