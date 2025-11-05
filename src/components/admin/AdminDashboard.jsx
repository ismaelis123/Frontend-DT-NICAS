import React from 'react';
import { useApi } from '../../hooks/useApi';
import { adminAPI } from '../../services/api';
import StatsCards from './StatsCards';
import UserManagement from './UserManagement';
import LoadingSpinner from '../ui/LoadingSpinner';
import Card from '../ui/Card';
import { Shield, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
  const { data: stats, loading, error } = useApi(() => adminAPI.getStats());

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
        <div className="text-red-600 mb-4">Error cargando dashboard: {error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Panel de Administración</h1>
          <p className="text-gray-600 mt-2">Gestiona usuarios, contenido y estadísticas de TD-NICAS</p>
        </div>
        <div className="flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-lg border border-primary-200">
          <Shield className="w-5 h-5" />
          <span className="font-medium">Administrador</span>
        </div>
      </div>

      {/* Estadísticas */}
      {stats && <StatsCards stats={stats.stats} />}

      {/* Gestión de usuarios */}
      <UserManagement />

      {/* Alertas importantes */}
      <Card className="border-yellow-200 bg-yellow-50">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-yellow-800">Área de Administración</h3>
            <p className="text-yellow-700 text-sm mt-1">
              Esta área es exclusiva para administradores. Todas las acciones realizadas aquí 
              son registradas y pueden afectar la experiencia de los usuarios.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;