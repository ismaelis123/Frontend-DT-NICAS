import React from 'react';
import Card from '../ui/Card';
import { Users, Camera, Shield, AlertTriangle, TrendingUp } from 'lucide-react';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Usuarios',
      value: stats.totalUsers,
      icon: Users,
      color: 'blue',
      change: '+12%',
    },
    {
      title: 'Publicaciones',
      value: stats.totalPosts,
      icon: Camera,
      color: 'green',
      change: '+8%',
    },
    {
      title: 'Administradores',
      value: stats.totalAdmins,
      icon: Shield,
      color: 'purple',
      change: null,
    },
    {
      title: 'Usuarios Bloqueados',
      value: stats.blockedUsers,
      icon: AlertTriangle,
      color: 'red',
      change: '-2%',
    },
    {
      title: 'Usuarios Activos',
      value: stats.activeUsers,
      icon: TrendingUp,
      color: 'green',
      change: '+5%',
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      red: 'bg-red-100 text-red-600',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                {card.change && (
                  <p className={`text-xs mt-1 ${
                    card.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {card.change} desde el mes pasado
                  </p>
                )}
              </div>
              <div className={`p-3 rounded-lg ${getColorClasses(card.color)}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default StatsCards;