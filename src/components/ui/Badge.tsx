import type { ReactNode } from 'react';

type BadgeColor = 'emerald' | 'blue' | 'red' | 'orange' | 'gray';

interface BadgeProps {
  children: ReactNode;
  color?: BadgeColor;
  className?: string;
}

export const Badge = ({ children, color = 'gray', className = '' }: BadgeProps) => {
  const colors = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    blue: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    red: 'bg-red-50 text-red-700 ring-red-600/10',
    orange: 'bg-orange-50 text-orange-700 ring-orange-600/20',
    gray: 'bg-gray-50 text-gray-600 ring-gray-500/10',
  };

  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${colors[color]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
