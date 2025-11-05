import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Camera, Users, Heart, Shield, ArrowRight } from 'lucide-react';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: Camera,
      title: 'Comparte Momentos',
      description: 'Sube imágenes y comparte tus experiencias con la comunidad nicaragüense.'
    },
    {
      icon: Users,
      title: 'Conecta con Otros',
      description: 'Descubre y sigue a otros usuarios, comenta y reacciona a sus publicaciones.'
    },
    {
      icon: Heart,
      title: 'Reacciona y Comenta',
      description: 'Expresa lo que sientes con "Me gusta" y "Me divierte", y deja tus comentarios.'
    },
    {
      icon: Shield,
      title: 'Comunidad Segura',
      description: 'Moderación activa para mantener un ambiente positivo y respetuoso.'
    }
  ];

  if (isAuthenticated) {
    return (
      <div className="w-full max-w-4xl mx-auto text-center py-4 xs:py-6 sm:py-8 px-3 xs:px-4 sm:px-6">
        <div className="mb-4 xs:mb-6 sm:mb-8 animate-fade-in">
          <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4 leading-tight">
            ¡Bienvenido de vuelta, {user?.username}! 👋
          </h1>
          <p className="text-sm xs:text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            La comunidad nicaragüense te espera. Comparte tus momentos y conecta con amigos.
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4 sm:gap-6 mt-6 xs:mt-8 sm:mt-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="card p-3 xs:p-4 sm:p-6 text-left hover:shadow-md transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-2 xs:mb-3 sm:mb-4">
                  <Icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-primary-600" />
                </div>
                <h3 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900 mb-1 xs:mb-2 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs xs:text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 xs:mt-8 sm:mt-12">
          <Link 
            to="/feed" 
            className="btn-primary text-sm xs:text-base sm:text-lg px-4 xs:px-6 sm:px-8 py-2 xs:py-3 inline-flex items-center space-x-1 xs:space-x-2 w-full xs:w-auto justify-center"
          >
            <span>Ver Feed de Publicaciones</span>
            <ArrowRight className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* HERO SECTION MEJORADA */}
      <section className="text-center py-6 xs:py-8 sm:py-12 px-3 xs:px-4 sm:px-6">
        <div className="mb-6 xs:mb-8 sm:mb-12 animate-fade-in">
          <h1 className="text-2xl xs:text-3xl sm:text-4xl font-bold text-gray-900 mb-3 xs:mb-4 sm:mb-6 leading-tight">
            Conecta con la comunidad{' '}
            <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              nicaragüense
            </span>
          </h1>
          <p className="text-base xs:text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-4 xs:mb-6 sm:mb-8 leading-relaxed">
            TD-NICAS es el lugar donde los nicas se reúnen para compartir momentos, 
            descubrir lugares y mantente conectados.
          </p>
          <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4 justify-center items-stretch xs:items-center">
            <Link 
              to="/register" 
              className="btn-primary text-sm xs:text-base sm:text-lg px-4 xs:px-6 sm:px-8 py-2 xs:py-3 inline-flex items-center space-x-1 xs:space-x-2 justify-center order-2 xs:order-1"
            >
              <span>Crear Cuenta Gratis</span>
              <ArrowRight className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
            </Link>
            <Link 
              to="/login" 
              className="btn-secondary text-sm xs:text-base sm:text-lg px-4 xs:px-6 sm:px-8 py-2 xs:py-3 justify-center order-1 xs:order-2"
            >
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION MEJORADA */}
      <section className="py-6 xs:py-8 sm:py-12 px-3 xs:px-4 sm:px-6">
        <div className="text-center mb-6 xs:mb-8 sm:mb-12 animate-fade-in">
          <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4 leading-tight">
            Todo lo que necesitas en una red social
          </h2>
          <p className="text-gray-600 text-sm xs:text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Diseñada específicamente para la comunidad nicaragüense, 
            con características que realmente importan.
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="text-center animate-fade-in p-3 xs:p-4" 
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 bg-primary-100 rounded-xl xs:rounded-2xl flex items-center justify-center mx-auto mb-2 xs:mb-3 sm:mb-4">
                  <Icon className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 text-primary-600" />
                </div>
                <h3 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900 mb-1 xs:mb-2 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs xs:text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA SECTION MEJORADA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg xs:rounded-xl sm:rounded-2xl p-4 xs:p-6 sm:p-8 text-center text-white animate-fade-in mx-2 xs:mx-0">
        <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold mb-2 xs:mb-3 sm:mb-4 leading-tight">
          ¿Qué esperas para unirte?
        </h2>
        <p className="text-blue-100 text-sm xs:text-base sm:text-lg mb-3 xs:mb-4 sm:mb-6 max-w-2xl mx-auto leading-relaxed">
          Miles de nicaragüenses ya están compartiendo sus experiencias. 
          Sé parte de esta comunidad en crecimiento.
        </p>
        <Link 
          to="/register" 
          className="inline-flex items-center bg-white text-primary-600 font-semibold px-4 xs:px-6 sm:px-8 py-2 xs:py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg text-sm xs:text-base sm:text-lg"
        >
          Comenzar Ahora
        </Link>
      </section>
    </div>
  );
};

export default Home;