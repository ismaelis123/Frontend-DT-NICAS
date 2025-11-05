import React from 'react';
import { Heart, Mail, Github } from 'lucide-react';
import { APP_CONFIG } from '../../utils/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-nicas text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">TD-NICAS</span>
            </div>
            <p className="text-blue-100 text-lg">
              Conectando a la comunidad nicaragüense alrededor del mundo
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Enlaces Rápidos</h3>
            <div className="space-y-2">
              <a href="/feed" className="block text-blue-100 hover:text-white transition-colors duration-200">
                Feed de Publicaciones
              </a>
              <a href="/about" className="block text-blue-100 hover:text-white transition-colors duration-200">
                Sobre Nosotros
              </a>
              <a href="/help" className="block text-blue-100 hover:text-white transition-colors duration-200">
                Centro de Ayuda
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-blue-100">
                <Mail className="w-4 h-4" />
                <span>soporte@tdnicas.com</span>
              </div>
              <div className="flex items-center space-x-3 text-blue-100">
                <Github className="w-4 h-4" />
                <span>github.com/tdnicas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-blue-400 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-blue-200 text-sm">
              © {currentYear} {APP_CONFIG.name}. Todos los derechos reservados.
            </div>
            <div className="flex items-center space-x-4 text-blue-200 text-sm">
              <span>Desarrollado con</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>por <strong className="text-white">{APP_CONFIG.company}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;