import { Card, CardContent } from '../../components/ui/Card';

export const ProductAnalyticsCard = ({ productName }: { productName: string }) => {
  return (
    <Card className="bg-emerald-50 border-emerald-100">
      <CardContent>
        <h4 className="font-semibold text-emerald-900 mb-2">Insight Kolix AI</h4>
        <p className="text-emerald-800 text-sm">
          Votre produit <strong>{productName}</strong> se vend très bien cette semaine. Les stocks pourraient être épuisés dans 4 jours. Nous vous conseillons de lancer un réapprovisionnement.
        </p>
      </CardContent>
    </Card>
  );
};

export default ProductAnalyticsCard;
