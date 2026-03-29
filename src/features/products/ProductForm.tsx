import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export const ProductForm = () => {
  return (
    <form className="space-y-6 max-w-2xl bg-white p-6 rounded-xl border border-gray-200">
      <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Informations de base</h3>
      <div className="grid grid-cols-1 gap-4">
        <Input label="Nom du produit" placeholder="Ex: Chaussures Nike" />
        <Input label="Type de produit" placeholder="Ex: Vêtements" />
        <div>
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2 min-h-[100px]"></textarea>
        </div>
      </div>

      <h3 className="text-lg font-medium text-gray-900 border-b pb-2 pt-4">Tarification</h3>
      <div className="grid grid-cols-2 gap-4">
        <Input label="Prix standard (FCFA)" type="number" />
        <Input label="Prix promotionnel (optionnel)" type="number" />
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t">
        <Button variant="outline" type="button">Annuler</Button>
        <Button variant="primary" type="submit">Enregistrer</Button>
      </div>
    </form>
  );
};

export default ProductForm;
