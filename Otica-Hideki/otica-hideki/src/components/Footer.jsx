import React from 'react';
import { Link } from 'react-router-dom';
import logoHideki from '../assets/logo-otica-hideki.png';

const Logo = () => (
  <img 
    src={logoHideki} 
    alt="Ótica Hideki"
    className="h-10 w-auto"
  />
);

// Ícones (substitua por ícones reais, ex: react-icons)
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const EnvelopeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
const FacebookIcon = () => <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.772-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>;
const InstagramIcon = () => <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2.042c-2.58 0-3.003.01-4.06.058C7.19 2.148 6.3 2.348 5.51 2.63c-.8.28-1.48.63-2.16 1.31-.68.68-1.03 1.36-1.31 2.16-.282.79-.482 1.68-.53 2.74-.048 1.057-.058 1.48-.058 4.06s.01 3.003.058 4.06c.048 1.06.248 1.95.53 2.74.28.8.63 1.48 1.31 2.16.68.68 1.36 1.03 2.16 1.31.79.282 1.68.482 2.74.53 1.057.048 1.48.058 4.06.058s3.003-.01 4.06-.058c1.06-.048 1.95-.248 2.74-.53.8-.28 1.48-.63 2.16-1.31.68-.68 1.03-1.36 1.31-2.16.282-.79.482-1.68.53-2.74.048-1.057.058-1.48.058-4.06s-.01-3.003-.058-4.06c-.048-1.06-.248-1.95-.53-2.74-.28-.8-.63-1.48-1.31-2.16-.68-.68-1.36-1.03-2.16-1.31-.79-.282-1.68-.482-2.74-.53-1.057-.048-1.48-.058-4.06-.058zM12 4.138c2.6 0 2.93.01 3.96.056.98.046 1.69.23 2.24.45.66.26 1.1.56 1.6.1.5.5.8 1 .45 1.6.22.55.4 1.26.45 2.24.046 1.03.056 1.36.056 3.96s-.01 2.93-.056 3.96c-.046.98-.23 1.69-.45 2.24-.26.66-.56 1.1-1 1.6-.5.5-1 .8-1.6.45-.55.22-1.26.4-2.24.45-1.03.046-1.36.056-3.96.056s-2.93-.01-3.96-.056c-.98-.046-1.69-.23-2.24-.45-.66-.26-1.1-.56-1.6-1-.5-.5-.8-1-.45-1.6-.22-.55-.4-1.26-.45-2.24-.046-1.03-.056-1.36-.056-3.96s.01-2.93.056-3.96c.046-.98.23-1.69.45-2.24.26-.66.56-1.1 1-1.6.5-.5 1-.8 1.6-.45.55-.22 1.26-.4 2.24-.45 1.03-.046 1.36-.056 3.96-.056zM12 9.75a4.383 4.383 0 100 8.766 4.383 4.383 0 000-8.766zM12 16a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5zM18.88 7.21a1.06 1.06 0 11-2.12 0 1.06 1.06 0 012.12 0z" clipRule="evenodd" /></svg>;
const YoutubeIcon = () => <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M19.803 5.483c-1.396-1.038-3.003-1.583-4.803-1.633C13.2 3.8 12.8 3.8 12 3.8s-1.2 0-3 .05c-1.8.05-3.407.595-4.803 1.633C2.8 6.52 2.25 8.127 2.2 9.927c-.05 1.8-.05 2.273 0 4.073c.05 1.8.6 3.407 1.997 4.443 1.396 1.038 3.003 1.583 4.803 1.633C10.8 20.127 11.2 20.127 12 20.127s1.2 0 3-.05c1.8-.05 3.407-.595 4.803-1.633C21.2 17.405 21.75 15.8 21.8 13.997c.05-1.8.05-2.273 0-4.073c-.05-1.8-.6-3.407-1.997-4.441zM9.75 15.3V8.7l6 3.3-6 3.3z" clipRule="evenodd" /></svg>;

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Seção Superior */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-gray-700">
          
          {/* Coluna 1: Logo e Slogan */}
          <div className="flex flex-col items-center md:items-start">
            <Logo />
            <p className="mt-2 text-sm text-center md:text-left text-otica-gray-footer">
              Enxergue o mundo de uma nova forma.
            </p>
          </div>

          {/* Coluna 2: Menu */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Menu</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-otica-gray-footer hover:text-gray-900">Início</Link></li>
              <li><Link to="/nossa-historia" className="text-sm text-otica-gray-footer hover:text-gray-900">Nossa História</Link></li>
              {/* Adicione outros links se necessário */}
            </ul>
          </div>

          {/* Coluna 3: Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Links</h3>
            <ul className="space-y-2">
              <li><Link to="/categorias" className="text-sm text-otica-gray-footer hover:text-gray-900">Categorias Populares</Link></li>
              <li><Link to="/parceiros" className="text-sm text-otica-gray-footer hover:text-gray-900">Nossos Parceiros</Link></li>
              <li><Link to="/colecao" className="text-sm text-otica-gray-footer hover:text-gray-900">Coleção de Verão 2026</Link></li>
              <li><Link to="/newsletter" className="text-sm text-otica-gray-footer hover:text-gray-900">Mantenha-se Conectado</Link></li>
            </ul>
          </div>

          {/* Coluna 4: Contatos */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contatos</h3>
            <ul className="space-y-3 text-sm text-otica-gray-footer">
              <li className="flex items-center">
                <MapPinIcon />
                <span className="ml-2">São Paulo - SP, Brasil</span>
              </li>
              <li className="flex items-center">
                <EnvelopeIcon />
                <span className="ml-2">oticashideki@gmail.com</span>
              </li>
              <li className="flex items-center">
                <PhoneIcon />
                <span className="ml-2">Fale Conosco</span>
              </li>
            </ul>
            {/* Ícones Sociais */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-500 hover:text-gray-900"><FacebookIcon /></a>
              <a href="#" className="text-gray-500 hover:text-gray-900"><InstagramIcon /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Seção Inferior (Copyright) */}
      <div className="bg-otica-gray-footer text-gray-200 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© 2025 Ótica Hideki</p>
          <p>Desenvolvido por <span className="font-bold">EnzoCosta</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;