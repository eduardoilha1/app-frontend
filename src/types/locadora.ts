export type Role = 'CLIENTE' | 'ADMIN';

export interface User {
  id: number;
  nome?: string;
  name?: string;
  email: string;
  role?: Role;
}

export interface Categoria {
  id: number;
  nome: string;
  valor_diaria: number;
  descricao?: string;
}

export interface Veiculo {
  id: number;
  placa: string;
  modelo: string;
  ano: number;
  cor: string;
  quilometragem: number;
  imagemUrl?: string;
  categoriaId: number;
  categoria?: Categoria;
  disponivel?: boolean;
}

export interface Reserva {
  id: number;
  data_inicio: string;
  data_fim: string;
  valor_total: number;
  status: 'ATIVA' | 'CONCLUIDA' | 'CANCELADA' | string;
  userId: number;
  veiculoId: number;
  veiculo?: Veiculo;
  user?: User;
}