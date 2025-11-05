import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  User, 
  LogOut, 
  Menu,
  X,
  Camera
} from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Inicio', href: '/', icon: Home },
    { name: 'Feed', href: '/feed', icon: Camera },
    { name: 'Mi Perfil', href: `/profile/${user?.id}`, icon: User },
  ];

  if (user?.isAdmin) {
    navigation.push({ name: 'Admin', href: '/admin', icon: User });
  }

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 w-full safe-area-padding">
      <div className="container-responsive">
        <div className="flex justify-between items-center h-12 xs:h-14 sm:h-16">
          {/* LOGO MEJORADO */}
          <Link to="/" className="flex items-center space-x-2 xs:space-x-3 group flex-shrink-0">
            <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg xs:rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <Camera className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="hidden xs:block">
              <span className="text-lg xs:text-xl font-bold text-gray-900 leading-tight">TD-NICAS</span>
              <div className="text-xxs xs:text-xs text-gray-500 -mt-1 leading-tight hidden sm:block">
                Comunidad Nicaragüense
              </div>
            </div>
          </Link>

          {/* NAVEGACIÓN DESKTOP MEJORADA */}
          <nav className="hidden md:flex items-center space-x-1 xs:space-x-2 flex-1 justify-center">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-1 xs:space-x-2 px-2 xs:px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-xs xs:text-sm ${
                    isActive(item.href)
                      ? 'bg-primary-100 text-primary-700 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-3 h-3 xs:w-4 xs:h-4" />
                  <span className="font-medium whitespace-nowrap">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* USER MENU MEJORADO */}
          <div className="hidden md:flex items-center space-x-2 xs:space-x-3 flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="text-right hidden lg:block">
                <div className="text-sm font-medium text-gray-900 leading-tight">{user?.username}</div>
                <div className="text-xs text-gray-500 leading-tight">
                  {user?.isAdmin ? 'Administrador' : 'Usuario'}
                </div>
              </div>
              <div className="w-7 h-7 xs:w-8 xs:h-8 bg-primary-100 rounded-full flex items-center justify-center border-2 border-white flex-shrink-0">
                <User className="w-3 h-3 xs:w-4 xs:h-4 text-primary-600" />
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-500 hover:text-red-600 transition-colors duration-200 p-1 xs:p-2 rounded-lg hover:bg-red-50 flex-shrink-0"
              title="Cerrar sesión"
            >
              <LogOut className="w-3 h-3 xs:w-4 xs:h-4" />
            </button>
          </div>

          {/* BOTÓN MENÚ MÓVIL MEJORADO */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 xs:p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex-shrink-0"
            aria-label="Menú principal"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* MENÚ MÓVIL MEJORADO */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-2 xs:py-3 border-t border-gray-200 animate-slide-up safe-area-padding">
            <nav className="flex flex-col space-y-1 xs:space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 xs:py-2.5 rounded-lg transition-all duration-200 text-sm xs:text-base ${
                      isActive(item.href)
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 xs:w-5 xs:h-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
              
              {/* INFO USUARIO MÓVIL MEJORADA */}
              <div className="px-3 py-2 xs:py-2.5 border-t border-gray-200 mt-1 xs:mt-2">
                <div className="flex items-center space-x-3 mb-2 xs:mb-3">
                  <div className="w-8 h-8 xs:w-10 xs:h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 xs:w-5 xs:h-5 text-primary-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-gray-900 text-sm xs:text-base truncate">
                      {user?.username}
                    </div>
                    <div className="text-xs xs:text-sm text-gray-500 truncate">
                      {user?.email}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 w-full px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 text-sm xs:text-base"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;