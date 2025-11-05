import React from 'react';
import { useParams } from 'react-router-dom';
import { useApi } from '../../hooks/useApi';
import { usersAPI } from '../../services/api';
import LoadingSpinner from '../ui/LoadingSpinner';
import Card from '../ui/Card';
import { User, Camera, Calendar, MapPin } from 'lucide-react';

const UserProfile = () => {
  const { userId } = useParams();
  const { data, loading, error } = useApi(() => usersAPI.getUserProfile(userId));

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">Error cargando perfil: {error}</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">Perfil no encontrado</div>
      </div>
    );
  }

  const { user, posts } = data;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header del perfil */}
      <Card className="relative overflow-hidden border-0 shadow-lg">
        {/* Banner */}
        <div className="h-32 bg-gradient-nicas"></div>
        
        {/* Información del usuario */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6 -mt-16">
            {/* Avatar */}
            <div className="relative">
              {user.profilePicture ? (
                <img 
                  src={user.profilePicture} 
                  alt={user.username}
                  className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-white bg-primary-100 flex items-center justify-center shadow-lg">
                  <User className="w-16 h-16 text-primary-600" />
                </div>
              )}
            </div>

            {/* Información */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-gray-900">{user.username}</h1>
              
              {user.bio && (
                <p className="text-gray-600 mt-2 max-w-2xl">{user.bio}</p>
              )}

              {/* Stats */}
              <div className="flex items-center space-x-6 mt-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Camera className="w-4 h-4" />
                  <span>{user.stats?.postCount || 0} publicaciones</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Se unió el {formatDate(user.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Publicaciones del usuario */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Publicaciones</h2>
        
        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <div key={post._id} className="card overflow-hidden group cursor-pointer hover:shadow-md transition-all duration-300">
                <img 
                  src={post.image} 
                  alt="Post"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {post.caption && (
                  <div className="p-3">
                    <p className="text-sm text-gray-600 line-clamp-2">{post.caption}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay publicaciones</h3>
            <p className="text-gray-500">Este usuario aún no ha compartido ninguna publicación.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default UserProfile;