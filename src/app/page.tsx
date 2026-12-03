'use client';

import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { Categoria, Veiculo } from '../types/locadora';
import { Navbar } from '../components/Navbar';
import { AuthModal } from '../components/AuthModal';
import { VeiculoCard } from '../components/VeiculoCard';
import { ReservaModal } from '../components/ReservaModal';
import { MinhasReservas } from '../components/MinhasReservas';
import { AdminPanel } from '../components/AdminPanel';

export default function HomePage() {
  const [abaAtiva, setAbaAtiva] = useState<'catalogo' | 'reservas' | 'admin'>('catalogo');
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  // Filtros
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>('');
  const [precoMax, setPrecoMax] = useState<string>('');

  // Modais
  const [authModalAberto, setAuthModalAberto] = useState(false);
  const [veiculoSelecionado, setVeiculoSelecionado] = useState<Veiculo | null>(null);

  const carregarDados = async () => {
    try {
      const [listaVeiculos, listaCategorias] = await Promise.all([
        api.getVeiculos(),
        api.getCategorias(),
      ]);
      setVeiculos(listaVeiculos);
      setCategorias(listaCategorias);
    } catch (error) {
      console.error('Erro ao buscar dados da API:', error);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const veiculosFiltrados = useMemo(() => {
    return veiculos.filter((v) => {
      const matchCategoria = categoriaFiltro ? String(v.categoriaId) === categoriaFiltro : true;
      const diaria = Number(v.categoria?.valor_diaria || 0);
      const matchPreco = precoMax ? diaria <= Number(precoMax) : true;
      return matchCategoria && matchPreco;
    });
  }, [veiculos, categoriaFiltro, precoMax]);

  return (
    <div>
      <Navbar
        abaAtiva={abaAtiva}
        setAbaAtiva={setAbaAtiva}
        onOpenAuth={() => setAuthModalAberto(true)}
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {abaAtiva === 'catalogo' && (
          <div className="space-y-6">
            {/* Barra de Filtros */}
            <div className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-end">
              <div className="w-full sm:w-64">
                <label className="block text-xs font-semibold text-slate-600 dark:text-white mb-1">Categoria</label>
                <select
                  value={categoriaFiltro}
                  onChange={(e) => setCategoriaFiltro(e.target.value)}
                  className="w-full border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
                >
                  <option value="">Todas as categorias</option>
                  {categorias.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-full sm:w-56">
                <label className="block text-xs font-semibold text-slate-600 dark:text-white mb-1">
                  Diária máxima (R$)
                </label>
                <input
                  type="number"
                  placeholder="Ex: 250"
                  value={precoMax}
                  onChange={(e) => setPrecoMax(e.target.value)}
                  className="w-full border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
                />
              </div>

              {(categoriaFiltro || precoMax) && (
                <button
                  onClick={() => {
                    setCategoriaFiltro('');
                    setPrecoMax('');
                  }}
                  className="text-sm text-amber-600 font-semibold hover:underline pb-2"
                >
                  Limpar filtros
                </button>
              )}
            </div>

            {/* Grid de Veículos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {veiculosFiltrados.map((v) => (
                <VeiculoCard
                  key={v.id}
                  veiculo={v}
                  onReservar={(item) => setVeiculoSelecionado(item)}
                />
              ))}
            </div>
          </div>
        )}

        {abaAtiva === 'reservas' && <MinhasReservas />}

        {abaAtiva === 'admin' && (
          <AdminPanel
            categorias={categorias}
            veiculos={veiculos}
            onAtualizar={carregarDados}
          />
        )}
      </main>

      {authModalAberto && <AuthModal onClose={() => setAuthModalAberto(false)} />}

      {veiculoSelecionado && (
        <ReservaModal
          veiculo={veiculoSelecionado}
          onClose={() => setVeiculoSelecionado(null)}
          onSuccess={() => setAbaAtiva('reservas')}
          onRequireAuth={() => {
            setVeiculoSelecionado(null);
            setAuthModalAberto(true);
          }}
        />
      )}
    </div>
  );
}