import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AdminDashboardPage = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    cpf: '',
    nome: '',
    estado: '',
    cidade: '',
    email: '',
    telefone: '',
    sort_by: 'mais_recente',
  });

  const getStatusClass = (status) => {
    switch (status) {
      case 'Novo':
        return 'bg-blue-100 text-blue-800';
      case 'Analisando':
        return 'bg-yellow-100 text-yellow-800';
      case 'Concluído':
        return 'bg-green-100 text-green-800';
      case 'Cancelado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const fetchPrescriptions = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams(filters);
      const response = await api.get('/admin/dashboard', { params });
      setPrescriptions(response.data);
    } catch (err) {
      setError(err.response?.data?.msg || 'Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchPrescriptions();
  }, [fetchPrescriptions]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    fetchPrescriptions();
  };

  const handleStatusChange = async (id, newStatus) => {
    // Req 7: Lógica de mudança de status
    const originalPrescriptions = [...prescriptions];
    
    // Otimista: atualiza a UI primeiro
    setPrescriptions(prescriptions.map(p => 
      p.id === id ? { ...p, status: newStatus } : p
    ));

    try {
      await api.put(`/admin/prescription/${id}/status`, { status: newStatus });
      // A UI já foi atualizada, talvez re-buscar para garantir consistência
      // fetchPrescriptions(); 
    } catch (err) {
      alert(err.response?.data?.msg || "Erro ao atualizar status");
      // Reverte a UI em caso de erro
      setPrescriptions(originalPrescriptions);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-6">Dashboard do Administrador</h1>

      {/* Req 6: Filtros */}
      <div className="bg-white p-6 shadow rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Filtrar Pedidos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input type="text" name="nome" placeholder="Filtrar por Nome" value={filters.nome} onChange={handleFilterChange} className="form-input rounded-md shadow-sm" />
          <input type="text" name="email" placeholder="Filtrar por Email" value={filters.email} onChange={handleFilterChange} className="form-input rounded-md shadow-sm" />
          <input type="text" name="cpf" placeholder="Filtrar por CPF" value={filters.cpf} onChange={handleFilterChange} className="form-input rounded-md shadow-sm" />
          <input type="text" name="telefone" placeholder="Filtrar por Telefone" value={filters.telefone} onChange={handleFilterChange} className="form-input rounded-md shadow-sm" />
          <input type="text" name="cidade" placeholder="Filtrar por Cidade" value={filters.cidade} onChange={handleFilterChange} className="form-input rounded-md shadow-sm" />
          <input type="text" name="estado" placeholder="Filtrar por Estado" value={filters.estado} onChange={handleFilterChange} className="form-input rounded-md shadow-sm" />
          <select name="sort_by" value={filters.sort_by} onChange={handleFilterChange} className="form-select rounded-md shadow-sm">
            <option value="mais_recente">Mais Recente</option>
            <option value="mais_antigo">Mais Antigo</option>
          </select>
          <button
            onClick={handleSearch}
            className="bg-otica-blue text-white px-4 py-2 rounded-md shadow-sm hover:bg-blue-700"
          >
            Buscar
          </button>
        </div>
      </div>

      {/* Tabela de Receitas */}
      {loading && <p>Carregando...</p>}
      {error && <p className="text-red-600">{error}</p>}
      
      <div className="bg-white shadow-lg rounded-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contato</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Localidade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Pedido</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Arquivo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status (Req 7)</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {prescriptions.length === 0 && !loading && (
              <tr><td colSpan="6" className="p-6 text-center text-gray-500">Nenhuma receita encontrada.</td></tr>
            )}
            {prescriptions.map((p) => (
              <tr key={p.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{p.user_nome}</div>
                  <div className="text-sm text-gray-500">{p.user_cpf}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{p.user_email}</div>
                  <div className="text-sm text-gray-500">{p.user_telefone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.user_cidade}, {p.user_estado}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(p.created_at).toLocaleDateString('pt-BR')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <a href={`${api.defaults.baseURL}/uploads/receitas/${p.filename}`} 
                     target="_blank" rel="noopener noreferrer"
                     className="text-otica-blue hover:underline">
                    Ver Receita
                  </a>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {/* Req 7: Controle de Status */}
                  <select
                    value={p.status}
                    onChange={(e) => handleStatusChange(p.id, e.target.value)}
                    className={`form-select rounded-md border-none text-xs ${getStatusClass(p.status)}`}
                  >
                    <option value="Novo">Novo</option>
                    <option value="Analisando">Analisando</option>
                    <option value="Concluído">Concluído</option>
                    <option value="Cancelado">Cancelado</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboardPage;