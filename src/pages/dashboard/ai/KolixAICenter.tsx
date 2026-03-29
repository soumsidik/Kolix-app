import AssistantChat from '../../../features/ai/AssistantChat';

export const KolixAICenter = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Kolix AI Center</h2>
      <p className="text-gray-600">Discutez avec votre assistant intelligent pour des analyses pousser.</p>
      <AssistantChat />
    </div>
  );
};

export default KolixAICenter;
