import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
}

export const OrderReceiptModal = ({ isOpen, onClose, orderId }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Reçu Commande #${orderId}`}>
      <div className="space-y-4">
        <p className="text-sm text-gray-500">Voici les détails générés pour le reçu. Il peut être imprimé ou partagé avec le client.</p>
        <div className="bg-gray-50 p-4 border border-dashed border-gray-300 rounded text-center">
          <p className="font-mono text-xs">[Zone de reçu textuel]</p>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Fermer</Button>
          <Button variant="primary">Imprimer / Partager</Button>
        </div>
      </div>
    </Modal>
  );
};

export default OrderReceiptModal;
