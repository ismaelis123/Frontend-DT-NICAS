import React, { useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { adminAPI } from '../../services/api';
import Button from '../ui/Button';
import Card, { CardHeader, CardContent } from '../ui/Card';
import LoadingSpinner from '../ui/LoadingSpinner';
import { Search, User, Shield, Ban, Trash2 } from 'lucide-react';

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const { data, loading, error, refetch } = useApi(() => 
    adminAPI.getAllUsers(currentPage, 10)
  );

  const handleBlockUser = async (userId, currentStatus) => {
    if (!window.confirm(
      `¿Estás seguro de que quieres ${currentStatus ? 'desbloquear' : 'bloquear'} a este usuario?`
    )) {
      return;
    }

    try {
      await adminAPI.toggleBlockUser(userId);
      refetch();
    } catch (error) {
      console.error('Error bloqueando usuario:', error);
      alert('Error al bloquear usuario');
    }
  };

  const handleDeleteUser = async (userId, username) => {
    if (!window.confirm(
      `¿Estás seguro de que quieres eliminar al usuario "${username}"? Esta acción no se puede deshacer.`
    )) {
      return;
    }

    try {
      await adminAPI.deleteUser(userId);
      refetch();
    } catch (error) {
      console.error('Error eliminando usuario:', error);
      alert('Error al eliminar usuario');
    }
  };

  const filteredUsers = data?.users?.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (loading) {
    return (
      <Card>
        <CardContent>
          <div className="flex justify-center items-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <h2 className="text-xl font-semibold text-gray-900">Gestión de Usuarios</h2>
          
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar usuarios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 animate-fade-in">
            Error cargando usuarios: {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Usuario</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Email</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Publicaciones</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Estado</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      {user.profilePicture ? (
                        <img 
                          src={user.profilePicture} 
                          alt={user.username}
                          className="w-8 h-8 rounded-full object-cover border border-gray-200"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center border border-gray-200">
                          <User className="w-4 h-4 text-primary-600" />
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-gray-900">{user.username}</div>
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                          {user.isAdmin && <Shield className="w-3 h-3" />}
                          <span>
                            {user.isAdmin ? 'Administrador' : 'Usuario'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{user.postCount || 0}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${
                      user.isBlocked ? 'badge-error' : 'badge-success'
                    }`}>
                      {user.isBlocked ? 'Bloqueado' : 'Activo'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant={user.isBlocked ? "secondary" : "outline"}
                        size="sm"
                        onClick={() => handleBlockUser(user._id, user.isBlocked)}
                        disabled={user.isAdmin}
                      >
                        <Ban className="w-3 h-3 mr-1" />
                        {user.isBlocked ? 'Desbloquear' : 'Bloquear'}
                      </Button>
                      
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteUser(user._id, user.username)}
                        disabled={user.isAdmin}
                      >
                        <Trash2 className="w-3 h-3 mr-1" />
                        Eliminar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No se encontraron usuarios
          </div>
        )}

        {/* Paginación */}
        {data?.pagination && data.pagination.totalPages > 1 && (
          <div className="flex items-center justify-between mt-6">
            <div className="text-sm text-gray-700">
              Mostrando página {data.pagination.currentPage} de {data.pagination.totalPages}
            </div>
            <div className="flex space-x-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={!data.pagination.hasPrev}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Anterior
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={!data.pagination.hasNext}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Siguiente
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UserManagement;