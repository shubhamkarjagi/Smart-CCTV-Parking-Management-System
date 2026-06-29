import React from 'react';

interface StatsCardProps {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  trend: string;
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  color,
  trend,
}: StatsCardProps) {

  const colorClasses: Record<string, string> = {
    cyan: 'bg-cyan-100 text-cyan-600',
    blue: 'bg-blue-100 text-blue-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
    green: 'bg-green-100 text-green-600',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-sm text-gray-600 font-medium">
            {title}
          </p>

          <h3 className="text-3xl font-bold text-gray-900 mt-4">
            {value}
          </h3>

          <p className="text-xs text-gray-500 mt-2">
            {trend}
          </p>
        </div>

        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[color]}`}
        >
          <Icon size={22} />
        </div>

      </div>
    </div>
  );
}