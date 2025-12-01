import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const SubmitPrescriptionPage = () => {
  const { auth } = useAuth(); // Ainda precisamos disso para o token

  // Estado para os campos manuais do formulário
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    cidade: '',
    estado: ''
  });

  const [file, setFile] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Handler genérico para atualizar o estado dos inputs de texto
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Por favor, anexe um arquivo de receita.');
      return;
    }
    // Verifica se o usuário está logado (tem token)
    if (!auth.token) {
        setError('Sua sessão expirou. Por favor, faça login novamente.');
        return;
    }

    setError('');
    setSuccess('');
    setSubmitLoading(true);

    // 1. Criar o FormData
    const dataToSend = new FormData();
    
    // 2. Adicionar o arquivo
    dataToSend.append('file', file);

    // 3. Adicionar todos os campos de texto do formulário manual
    dataToSend.append('nome', formData.nome);
    dataToSend.append('email', formData.email);
    dataToSend.append('telefone', formData.telefone);
    dataToSend.append('cpf', formData.cpf);
    dataToSend.append('cidade', formData.cidade);
    dataToSend.append('estado', formData.estado);

    try {
      // 4. Enviar TUDO para o backend, com o Token de autorização
      const response = await api.post('/prescription/submit', dataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${auth.token}` // ESSENCIAL
        },
      });
      
      setSuccess(response.data.msg);
      
      // Limpar o formulário
      setFile(null);
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        cpf: '',
        cidade: '',
        estado: ''
      });
      document.getElementById('file-upload').value = null;

    } catch (err) {
      setError(err.response?.data?.msg || 'Erro ao enviar receita.');
    } finally {
      setSubmitLoading(false);
    }
  };

  // Não precisamos mais do "userLoading"
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 shadow-lg rounded-lg">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">
          Enviar Receita
        </h2>

        {/* Formulário único para dados e arquivo */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Seção de Dados Manuais */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">1. Suas Informações</h3>
            <p className="text-sm text-gray-500">
              Por favor, preencha seus dados para identificação da receita.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-gray-700">
                  Nome Completo
                </label>
                <input
                  type="text"
                  name="nome"
                  id="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-otica-blue focus:ring-otica-blue sm:text-sm"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-otica-blue focus:ring-otica-blue sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="telefone" className="block text-sm font-medium text-gray-700">
                  Telefone (WhatsApp)
                </label>
                <input
                  type="tel"
                  name="telefone"
                  id="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-otica-blue focus:ring-otica-blue sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="cpf" className="block text-sm font-medium text-gray-700">
                  CPF
                </label>
                <input
                  type="text"
                  name="cpf"
                  id="cpf"
                  value={formData.cpf}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-otica-blue focus:ring-otica-blue sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="cidade" className="block text-sm font-medium text-gray-700">
                  Cidade
                </label>
                <input
                  type="text"
                  name="cidade"
                  id="cidade"
                  value={formData.cidade}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-otica-blue focus:ring-otica-blue sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="estado" className="block text-sm font-medium text-gray-700">
                  Estado
                </label>
                <input
                  type="text"
                  name="estado"
                  id="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-otica-blue focus:ring-otica-blue sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* Seção de Upload de Arquivo */}
          <div className="space-y-4">
             <h3 className="text-lg font-semibold text-gray-800">2. Anexo da Receita</h3>
            <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700">
              Anexar Receita (PNG, JPG, PDF)
            </label>
            <div className="mt-1 flex items-center">
              <input
                id="file-upload"
                name="file-upload"
                type="file"
                accept=".png,.jpg,.jpeg,.pdf"
                onChange={handleFileChange}
                required
                className="block w-full text-sm text-gray-500
                          file:mr-4 file:py-2 file:px-4
                          file:rounded-md file:border-0
                          file:text-sm file:font-semibold
                          file:bg-blue-50 file:text-otica-blue
                          hover:file:bg-blue-100"
              />
            </div>
            {file && <p className="mt-2 text-sm text-gray-600">Arquivo selecionado: {file.name}</p>}
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}
          {success && <div className="text-sm text-green-600">{success}</div>}

          {/* Seção de Envio */}
          <div>
            <button
              type="submit"
              // Desabilita se estiver enviando ou se o usuário não estiver logado
              disabled={submitLoading || !auth.token}
              className="w-full flex justify-center rounded-md border border-transparent bg-otica-red py-3 px-4 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:bg-gray-400"
            >
              {submitLoading ? 'Enviando...' : 'Enviar Receita'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitPrescriptionPage;