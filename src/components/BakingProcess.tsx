interface BakingProcessProps {
  onBake: () => void;
  isBaking: boolean;
  disabled: boolean;
}

const BakingProcess = ({ onBake, isBaking, disabled }: BakingProcessProps) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-purple-800 mb-6">
        Baking Station
      </h2>
      
      <div className="space-y-4">
        <div className="text-center">
          {isBaking ? (
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              </div>
              <p className="text-lg font-medium text-purple-700">
                Baking your cupcake...
              </p>
              <div className="flex justify-center space-x-1">
                <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-6xl">👨‍🍳</div>
              <p className="text-gray-600">
                Ready to bake your delicious cupcake!
              </p>
            </div>
          )}
        </div>
        
        <button
          onClick={onBake}
          disabled={isBaking || disabled}
          className={`w-full py-4 px-6 rounded-full font-bold text-lg transition-all duration-200
            ${isBaking || disabled
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 shadow-lg"
            }
          `}
        >
          {isBaking ? "Baking..." : disabled ? "See Your Score Above!" : "🎂 Bake Cupcake!"}
        </button>
        
        {disabled && !isBaking && (
          <div className="text-center text-sm text-gray-500">
            Create a new cupcake to bake again!
          </div>
        )}
      </div>
    </div>
  );
};

export default BakingProcess;
