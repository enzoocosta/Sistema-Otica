// Importe o useState (novo) e o ícone (novo)
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoHideki from '../assets/logo-otica-hideki.png'; 
import { FaUserCircle } from 'react-icons/fa'; // <-- 1. NOVO ÍCONE

// Logo (use o SVG ou imagem real)
const Logo = () => (
  <img 
    src={logoHideki} 
    alt="Ótica Hideki" 
    className="h-10 w-auto"
  />
);

const Navbar = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  // 2. NOVO ESTADO para controlar o dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false); // <-- 3. ATUALIZADO para fechar o menu
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          {/* Links da Navegação (Centro) - Sem alteração */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <Link to="/" className="text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
              Início
            </Link>
            <Link to="/nossa-historia" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
              Nossa História
            </Link>
            <Link to="/contatos" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
              Contatos
            </Link>
            <Link to="/enviar-receita" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
              Enviar Receita
            </Link>
          </div>

          {/* 4. TUDO AQUI DENTRO FOI SUBSTITUÍDO */}
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            {auth.token ? (
              // --- SE ESTIVER LOGADO (Mostra o Ícone) ---
              <div className="ml-3 relative">
                <div>
                  <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                    className="flex text-sm rounded-full text-gray-500 hover:text-otica-blue focus:outline-none"
                  >
                    <span className="sr-only">Abrir menu</span>
                    <FaUserCircle className="h-8 w-8" />
                  </button>
                </div>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5">
                    
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">
                      Logado como: <strong>{auth.role}</strong>
                    </div>

                    {auth.role === 'admin' && (
                      <Link 
                        to="/admin/dashboard" 
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Dashboard
                      </Link>
                    )}

                    {auth.role === 'user' && (
                      <Link 
                        to="/minha-conta" 
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Minha Conta
                      </Link>
                    )}
                    
                    <button 
                      onClick={handleLogout} 
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // --- SE ESTIVER DESLOGADO (Mostra o Botão) ---
              <Link
                to="/login"
                className="bg-otica-blue text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Login / Registrar
              </Link>
            )}
          </div>
          
          {/* TODO: Menu Hamburguer para mobile */}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;