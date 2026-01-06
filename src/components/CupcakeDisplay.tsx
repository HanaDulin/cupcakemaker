import { CupcakeConfig } from "./CupcakeMaker";

interface CupcakeDisplayProps {
  cupcake: CupcakeConfig;
  isBaking: boolean;
}

const CupcakeDisplay = ({ cupcake, isBaking }: CupcakeDisplayProps) => {
  const getBaseColor = (base: string): string => {
    const colors: Record<string, string> = {
      vanilla: "bg-yellow-100",
      chocolate: "bg-amber-800",
      strawberry: "bg-pink-200",
      red_velvet: "bg-red-600"
    };
    return colors[base] || "bg-yellow-100";
  };

  const getFrostingColor = (frosting: string): string => {
    const colors: Record<string, string> = {
      pink: "bg-pink-400",
      white: "bg-white",
      chocolate: "bg-amber-600",
      cream: "bg-yellow-50",
      blue: "bg-blue-400",
      green: "bg-green-400"
    };
    return colors[frosting] || "bg-pink-400";
  };

  const getToppingEmoji = (topping: string): string => {
    const toppings: Record<string, string> = {
      sprinkles: "🌈",
      chocolate_chips: "🍫",
      strawberry: "🍓",
      nuts: "🥜",
      coconut: "🥥",
      oreo: "🍪"
    };
    return toppings[topping] || "🌈";
  };

  const getDecorationEmoji = (decoration: string): string => {
    const decorations: Record<string, string> = {
      cherry: "🍒",
      candle: "🕯️",
      flower: "🌸",
      heart: "❤️",
      star: "⭐"
    };
    return decorations[decoration] || "🍒";
  };

  return (
    <div className="bg-white rounded-lg p-8 shadow-lg">
      <h2 className="text-2xl font-bold text-purple-800 mb-6 text-center">
        Your Cupcake
      </h2>
      
      <div className="flex justify-center items-center h-64">
        <div className={`relative transition-all duration-500 ${isBaking ? "animate-bounce" : ""}`}>
          {/* Cupcake Liner */}
          <div className="w-32 h-20 bg-gradient-to-b from-red-600 to-red-800 rounded-b-full border-4 border-red-900 relative">
            {/* Cupcake Base */}
            <div 
              className={`absolute inset-x-2 top-0 h-16 ${getBaseColor(cupcake.base)} rounded-t-lg transition-colors duration-300`}
            />
          </div>
          
          {/* Frosting */}
          <div 
            className={`absolute -top-8 left-1/2 transform -translate-x-1/2 w-28 h-12 ${getFrostingColor(cupcake.frosting)} rounded-full transition-colors duration-300 shadow-md`}
          >
            {/* Frosting Swirl */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-8 bg-inherit rounded-full opacity-80" />
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-inherit rounded-full opacity-60" />
          </div>
          
          {/* Topping */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-2xl">
            {getToppingEmoji(cupcake.topping)}
          </div>
          
          {/* Decoration */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-xl">
            {getDecorationEmoji(cupcake.decoration)}
          </div>
          
          {/* Baking Effect */}
          {isBaking && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-4xl animate-spin">🔥</div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          {isBaking ? "Baking in progress..." : "Ready to bake!"}
        </p>
      </div>
    </div>
  );
};

export default CupcakeDisplay;
