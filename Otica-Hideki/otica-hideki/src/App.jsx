import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/Home.jsx';
import LoginPage from './pages/Login.jsx';
import RegisterPage from './pages/Cadastro.jsx';
import SubmitPrescriptionPage from './pages/EnviarReceita.jsx';
import AdminLoginPage from './pages/AdminLogin.jsx';
import AdminDashboardPage from './pages/AdminDashboard.jsx';
import ProtectedRoute from './components/RotaProtegida.jsx';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Rota de Cliente Protegida */}
            <Route 
              path="/enviar-receita" 
              element={
                <ProtectedRoute allowedRoles={['user']}>
                  <SubmitPrescriptionPage />
                </ProtectedRoute>
              } 
            />
            
            {/* Rotas de Admin */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } 
            />

            {/* Adicione outras rotas (Nossa História, Contatos) aqui */}
            {/* <Route path="/nossa-historia" element={<NossaHistoriaPage />} /> */}
            {/* <Route path="/contatos" element={<ContatosPage />} /> */}

          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;