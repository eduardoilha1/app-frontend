import { Gauge, Calendar, Tag, Car } from 'lucide-react';
import { Veiculo } from '../types/locadora';

interface VeiculoCardProps {
  veiculo: Veiculo;
  onReservar: (veiculo: Veiculo) => void;
}

export function VeiculoCard({ veiculo, onReservar }: VeiculoCardProps) {
  const diaria = Number(veiculo.categoria?.valor_diaria || 0);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        {/* Imagem do Veículo */}
        <div className="h-44 w-full bg-slate-100 dark:bg-slate-800 relative flex items-center justify-center overflow-hidden">
          {veiculo.imagemUrl ? (
            <img
              src={veiculo.imagemUrl}
              alt={veiculo.modelo}
              className="w-full h-full object-cover"
            />
          ) : (
            <Car className="w-14 h-14 text-slate-300 dark:text-slate-600" />
          )}

          <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 shadow-sm">
            <Tag className="w-3 h-3" />
            {veiculo.categoria?.nome || `Categoria #${veiculo.categoriaId}`}
          </span>
        </div>

        {/* Informações */}
        <div className="p-5 pb-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{veiculo.modelo}</h3>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
              {veiculo.placa}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 capitalize mb-4">
            Cor: {veiculo.cor}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl mb-4">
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
      </div>

      {/* Rodapé com Preço */}
      <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 block">Diária</span>
          <span className="text-lg font-extrabold text-slate-900 dark:text-white">
            R$ {diaria.toFixed(2).replace('.', ',')}
          </span>
        </div>

        <button
          onClick={() => onReservar(veiculo)}
          className="bg-slate-900 dark:bg-amber-500 dark:text-slate-950 hover:bg-amber-500 hover:text-slate-950 text-white text-sm font-semibold px-4 py-2 rounded-xl transition"
        >
          Alugar
        </button>
      </div>
    </div>
  );
}