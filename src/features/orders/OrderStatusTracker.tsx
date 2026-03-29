import { Badge } from '../../components/ui/Badge';

export const OrderStatusTracker = ({ status }: { status: string }) => {
  // Simplistic mapper
  const bgColors: Record<string, string> = {
    'En cours': 'blue',
    'Livrée': 'emerald',
    'Annulée': 'red',
    'Reportée': 'orange'
  };
  
  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-500">Statut actuel :</span>
      <Badge color={bgColors[status] as any || 'gray'}>{status}</Badge>
    </div>
  );
};

export default OrderStatusTracker;
