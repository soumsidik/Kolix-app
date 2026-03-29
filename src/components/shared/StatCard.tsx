import type { ReactNode } from 'react';
import { Card, CardContent } from '../ui/Card';

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon?: ReactNode;
}

export const StatCard = ({ title, value, trend, trendUp, icon }: StatCardProps) => {
  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="truncate">
            <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          </div>
          {icon && <div className="p-3 bg-emerald-50 rounded-full text-emerald-600">{icon}</div>}
        </div>
        {trend && (
          <div className="mt-4 flex items-center text-sm">
            <span className={trendUp ? 'text-emerald-600 font-medium' : 'text-red-600 font-medium'}>
              {trendUp ? '+' : '-'}{trend}
            </span>
            <span className="ml-2 text-gray-500">depuis le mois dernier</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
