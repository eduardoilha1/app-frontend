'use client';

import { Car, CalendarCheck, ShieldCheck, LogOut, LogIn, Sun, Moon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface NavbarProps {
  abaAtiva: 'catalogo' | 'reservas' | 'admin';
  setAbaAtiva: (aba: 'catalogo' | 'reservas' | 'admin') => void;
  onOpenAuth: () => void;
}

export function Navbar({ abaAtiva, setAbaAtiva, onOpenAuth }: NavbarProps) {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-slate-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => setAbaAtiva('catalogo')}
          className="flex items-center gap-2 font-bold text-xl tracking-tight text-amber-400"
        >
          <Car className="w-6 h-6" />
          <span>Locadora WEB</span>
        </button>

        <nav className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setAbaAtiva('catalogo')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              abaAtiva === 'catalogo' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-800'
            }`}
          >
            Catálogo
          </button>

          {user && (
            <button
              onClick={() => setAbaAtiva('reservas')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                abaAtiva === 'reservas' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-800'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Minhas Reservas</span>
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => setAbaAtiva('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                abaAtiva === 'admin' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-800'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Administração</span>
            </button>
          )}

          {/* Botão Modo Claro / Escuro */}
          <button
            onClick={toggleTheme}
            title={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 transition"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {user ? (
            <div className="flex items-center gap-3 pl-3 border-l border-slate-700">
              <span className="text-xs text-slate-300 hidden sm:inline">
                Olá, <strong>{user.nome}</strong>
              </span>
              <button
                onClick={logout}
                title="Sair"
                className="p-2 rounded-lg bg-slate-800 hover:bg-red-600 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-1.5 rounded-lg text-sm transition"
            >
              <LogIn className="w-4 h-4" />
              <span>Entrar</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}