import { Gauge, Calendar, Tag } from 'lucide-react';
import { Veiculo } from '../types/locadora';

interface VeiculoCardProps {
  veiculo: Veiculo;
  onReservar: (veiculo: Veiculo) => void;
}

export function VeiculoCard({ veiculo, onReservar }: VeiculoCardProps) {
  const diaria = Number(veiculo.categoria?.valor_diaria || 0);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
            <Tag className="w-3 h-3" />
            {veiculo.categoria?.nome || `Categoria #${veiculo.categoriaId}`}
          </span>
          <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
            {veiculo.placa}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900">{veiculo.modelo}</h3>
        <p className="text-sm text-slate-500 capitalize mb-4">Cor: {veiculo.cor}</p>

        <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Ano {veiculo.ano}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-4 h-4 text-slate-400" />
            <span>{veiculo.quilometragem.toLocaleString('pt-BR')} km</span>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 block">Diária</span>
          <span className="text-lg font-extrabold text-slate-900">
            R$ {diaria.toFixed(2).replace('.', ',')}
          </span>
        </div>

        <button
          onClick={() => onReservar(veiculo)}
          className="bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white text-sm font-semibold px-4 py-2 rounded-xl transition"
        >
          Alugar
        </button>
      </div>
    </div>
  );
}