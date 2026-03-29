import { MessageSquare } from 'lucide-react';

export const KolixAIBubble = () => {
  return (
    <button className="fixed bottom-6 right-6 p-4 rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 z-50 flex items-center gap-2">
      <MessageSquare className="w-6 h-6" />
      <span className="font-medium hidden sm:inline">Kolix AI</span>
    </button>
  );
};

export default KolixAIBubble;
