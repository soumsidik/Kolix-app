export const AssistantChat = () => {
  return (
    <div className="flex flex-col h-[500px] bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="p-4 border-b border-gray-200 bg-emerald-50 rounded-t-xl">
        <h3 className="font-semibold text-emerald-800">Kolix AI</h3>
        <p className="text-xs text-emerald-600">Votre assistant intelligent</p>
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-200 flex-shrink-0 flex items-center justify-center text-emerald-700 text-xs font-bold">AI</div>
          <div className="bg-gray-100 p-3 rounded-lg rounded-tl-none text-sm text-gray-800">
            Bienvenue ! Que voulez-vous savoir sur les performances de votre boutique aujourd'hui ?
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-gray-200">
        <input 
          type="text" 
          placeholder="Posez votre question..." 
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
        />
      </div>
    </div>
  );
};

export default AssistantChat;
