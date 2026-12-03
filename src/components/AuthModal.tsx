'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function AuthModal({ onClose }: { onClose: () => void }) {
  const { login, register } = useAuth();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      if (modoCadastro) {
        await register(nome, email, senha);
      } else {
        await login(email, senha);
      }
      onClose();
    } catch (err: any) {
      setErro(err.message || 'Falha na autenticação');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-700">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-slate-900 mb-1">
          {modoCadastro ? 'Criar nova conta' : 'Acessar sua conta'}
        </h2>
        <p className="text-sm text-slate-500 mb-5">
          {modoCadastro ? 'Cadastre-se para reservar veículos.' : 'Entre para gerenciar suas locações.'}
        </p>

        {erro && <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm">{erro}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {modoCadastro && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome completo</label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
            <input
              type="password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-lg text-sm transition disabled:opacity-50"
          >
            {carregando ? 'Processando...' : modoCadastro ? 'Cadastrar' : 'Entrar'}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-slate-600">
          {modoCadastro ? 'Já possui cadastro?' : 'Ainda não tem conta?'}{' '}
          <button
            type="button"
            onClick={() => setModoCadastro(!modoCadastro)}
            className="text-amber-600 font-semibold hover:underline"
          >
            {modoCadastro ? 'Fazer login' : 'Cadastre-se'}
          </button>
        </div>
      </div>
    </div>
  );
}