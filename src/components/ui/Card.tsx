import type { ReactNode } from 'react';

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  return (
    <div className={`bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) => {
  return (
    <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
      <div>
        <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

export const CardContent = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  return (
    <div className={`px-5 py-5 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
