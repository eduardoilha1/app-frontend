import { Categoria, Reserva, Veiculo } from '../types/locadora';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const message = Array.isArray(errorData.message)
      ? errorData.message.join(', ')
      : errorData.message || 'Erro na requisição';
    throw new Error(message);
  }

  if (res.status === 204) return {} as T;
  return res.json();
}

export const api = {
  // Autenticação
  login: (data: { email: string; senha: string }) =>
    request<{ access_token: string; user?: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  register: (data: { nome: string; email: string; senha: string }) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Categorias
  getCategorias: () => request<Categoria[]>('/categorias'),
  createCategoria: (data: Omit<Categoria, 'id'>) =>
    request<Categoria>('/categorias', { method: 'POST', body: JSON.stringify(data) }),
  deleteCategoria: (id: number) =>
    request(`/categorias/${id}`, { method: 'DELETE' }),

  // Veículos
  getVeiculos: () => request<Veiculo[]>('/veiculos'),
  createVeiculo: (data: Omit<Veiculo, 'id' | 'categoria'>) =>
    request<Veiculo>('/veiculos', { method: 'POST', body: JSON.stringify(data) }),
  deleteVeiculo: (id: number) =>
    request(`/veiculos/${id}`, { method: 'DELETE' }),

  // Reservas
  // src/services/api.ts
  getReservas: () => request<Reserva[]>('/reservas/minhas'), // ajuste para o nome exato do @Get(...)
  createReserva: (data: { data_inicio: string; data_fim: string; veiculoId: number }) =>
    request<Reserva>('/reservas', { method: 'POST', body: JSON.stringify(data) }),
  cancelarReserva: (id: number) =>
    request<Reserva>(`/reservas/${id}/cancelar`, {
      method: 'PATCH',
    }),


};