'use client';

import { useMemo, useState } from 'react';
import { X, CalendarDays, Info } from 'lucide-react';
import { Veiculo } from '../types/locadora';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface ReservaModalProps {
  veiculo: Veiculo;
  onClose: () => void;
  onSuccess: () => void;
  onRequireAuth: () => void;
}

export function ReservaModal({ veiculo, onClose, onSuccess, onRequireAuth }: ReservaModalProps) {
  const { user } = useAuth();
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const diaria = Number(veiculo.categoria?.valor_diaria || 0);

  const { dias, total } = useMemo(() => {
    if (!dataInicio || !dataFim) return { dias: 0, total: 0 };
    const inicio = new Date(dataInicio);
    const fim = new Date(dataFim);
    const diffMs = fim.getTime() - inicio.getTime();
    const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    if (diffDias <= 0) return { dias: 0, total: 0 };
    return { dias: diffDias, total: diffDias * diaria };
  }, [dataInicio, dataFim, diaria]);

  const handleConfirmar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onRequireAuth();
      return;
    }
    if (dias <= 0) {
      setErro('A data de devolução deve ser posterior à data de retirada.');
      return;
    }

    setErro('');
    setEnviando(true);
    try {
      await api.createReserva({
        veiculoId: veiculo.id,
        data_inicio: dataInicio,
        data_fim: dataFim,
      });
      onSuccess();
      onClose();
    } catch (err: any) {
      setErro(err.message || 'Não foi possível concluir a reserva.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl relative">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-700">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-slate-900">{veiculo.modelo}</h2>
        <p className="text-sm text-slate-500 mb-4">
          {veiculo.categoria?.nome} • Placa {veiculo.placa} • Ano {veiculo.ano} • Cor {veiculo.cor}
        </p>

        {veiculo.categoria?.descricao && (
          <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl text-xs text-slate-600 mb-4">
            <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>{veiculo.categoria.descricao}</span>
          </div>
        )}

        {erro && <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm">{erro}</div>}

        <form onSubmit={handleConfirmar} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Data de Retirada</label>
              <input
                type="date"
                required
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Data de Devolução</label>
              <input
                type="date"
                required
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-amber-900">
              <CalendarDays className="w-5 h-5 text-amber-600" />
              <span>
                {dias > 0 ? `${dias} diária(s) × R$ ${diaria.toFixed(2)}` : 'Selecione o período'}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-amber-700 block">Valor Estimado</span>
              <span className="text-xl font-extrabold text-slate-900">
                R$ {total.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={enviando}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl text-sm transition disabled:opacity-50"
          >
            {!user ? 'Fazer Login para Reservar' : enviando ? 'Confirmando...' : 'Confirmar Reserva'}
          </button>
        </form>
      </div>
    </div>
  );
}