'use client';

import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { Categoria, Veiculo } from '../types/locadora';
import { api } from '../services/api';

interface AdminPanelProps {
  categorias: Categoria[];
  veiculos: Veiculo[];
  onAtualizar: () => void;
}

export function AdminPanel({ categorias, veiculos, onAtualizar }: AdminPanelProps) {
  // Form Categoria
  const [nomeCat, setNomeCat] = useState('');
  const [valorDiaria, setValorDiaria] = useState('');
  const [descricaoCat, setDescricaoCat] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');

  // Form Veículo
  const [placa, setPlaca] = useState('');
  const [modelo, setModelo] = useState('');
  const [ano, setAno] = useState('2025');
  const [cor, setCor] = useState('');
  const [km, setKm] = useState('0');
  const [categoriaId, setCategoriaId] = useState('');

  const handleAddCategoria = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createCategoria({
      nome: nomeCat,
      valor_diaria: Number(valorDiaria),
      descricao: descricaoCat,
    });
    setNomeCat('');
    setValorDiaria('');
    setDescricaoCat('');
    onAtualizar();
  };

  const handleAddVeiculo = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createVeiculo({
      placa,
      modelo,
      ano: Number(ano),
      cor,
      quilometragem: Number(km),
      categoriaId: Number(categoriaId),
      imagemUrl: imagemUrl || undefined,
    });
    setPlaca('');
    setModelo('');
    setCor('');
    setKm('0');
    onAtualizar();
    setImagemUrl('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Gestão de Categorias */}
      <div className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Cadastrar Categoria</h3>
        <form onSubmit={handleAddCategoria} className="space-y-3">
          <input
            type="text"
            placeholder="Nome (ex: SUV, Hatch, Sedan)"
            required
            value={nomeCat}
            onChange={(e) => setNomeCat(e.target.value)}
            className="w-full border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Valor da diária (R$)"
            required
            value={valorDiaria}
            onChange={(e) => setValorDiaria(e.target.value)}
            className="w-full border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Descrição"
            value={descricaoCat}
            onChange={(e) => setDescricaoCat(e.target.value)}
            className="w-full border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Adicionar Categoria
          </button>
        </form>

        <div className="divide-y divide-slate-100 pt-2">
          {categorias.map((c) => (
            <div key={c.id} className="py-2.5 flex items-center justify-between text-sm">
              <div>
                <strong>{c.nome}</strong> — R$ {Number(c.valor_diaria).toFixed(2)}/dia
              </div>
              <button
                onClick={() => api.deleteCategoria(c.id).then(onAtualizar)}
                className="text-red-500 hover:text-red-700 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Gestão de Veículos */}
      <div className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Cadastrar Veículo</h3>
        <form onSubmit={handleAddVeiculo} className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Modelo (ex: Onix Plus)"
            required
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            className="col-span-2 border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Placa (ABC1D23)"
            required
            value={placa}
            onChange={(e) => setPlaca(e.target.value)}
            className="border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Cor"
            required
            value={cor}
            onChange={(e) => setCor(e.target.value)}
            className="border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Ano"
            required
            value={ano}
            onChange={(e) => setAno(e.target.value)}
            className="border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Quilometragem"
            required
            value={km}
            onChange={(e) => setKm(e.target.value)}
            className="border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="URL da imagem (ex: https://... ou /carros/mobi.jpg)"
            value={imagemUrl}
            onChange={(e) => setImagemUrl(e.target.value)}
            className="col-span-2 border border-slate-300 dark:border-slate-700 dark:bg-slate-800 rounded-lg px-3 py-2 text-sm"
          />
          <select
            required
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            className="col-span-2 border bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
          >
            <option value="">Selecione a categoria...</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome} (R$ {Number(c.valor_diaria).toFixed(2)})
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="col-span-2 inline-flex justify-center items-center gap-1.5 bg-amber-500 text-slate-950 dark:text-white px-4 py-2 rounded-lg text-sm font-bold"
          >
            <Plus className="w-4 h-4" /> Adicionar Veículo
          </button>
        </form>

        <div className="divide-y divide-slate-100 pt-2">
          {veiculos.map((v) => (
            <div key={v.id} className="py-2.5 flex items-center justify-between text-sm">
              <div>
                <strong>{v.modelo}</strong> ({v.placa})
              </div>
              <button
                onClick={() => api.deleteVeiculo(v.id).then(onAtualizar)}
                className="text-red-500 hover:text-red-700 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}