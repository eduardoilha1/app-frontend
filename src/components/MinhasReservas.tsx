'use client';

import { useEffect, useState } from 'react';
import { Reserva } from '../types/locadora';
import { api } from '../services/api';

export function MinhasReservas() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = async () => {
    setCarregando(true);
    try {
      const dados = await api.getReservas();
      setReservas(dados);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const handleCancelar = async (id: number) => {
    await api.cancelarReserva(id);
    carregar();
  };

  if (carregando) return <p className="text-slate-500 dark:text-white">Carregando histórico...</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Histórico de Locações</h2>

      {reservas.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-slate-500 dark:text-white">
          Você ainda não possui reservas registradas.
        </div>
      ) : (
        <div className="grid gap-4">
          {reservas.map((r) => (
            <div
              key={r.id}
              className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {r.veiculo?.modelo || `Veículo #${r.veiculoId}`}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-slate-100 text-slate-700 dark:bg-slate-600 dark:text-white">
                    {r.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-white">
                  Período: {new Date(r.data_inicio).toLocaleDateString('pt-BR')} até{' '}
                  {new Date(r.data_fim).toLocaleDateString('pt-BR')}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total</span>
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    R$ {Number(r.valor_total).toFixed(2).replace('.', ',')}
                  </span>
                </div>

                {r.status !== 'CANCELADA' && r.status !== 'CONCLUIDA' && (
                  <button
                    onClick={() => handleCancelar(r.id)}
                    className="text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 px-3 py-2 rounded-lg transition"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}