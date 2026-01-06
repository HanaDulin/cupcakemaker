import { CupcakeConfig } from "./CupcakeMaker";

interface IngredientSelectorProps {
  cupcake: CupcakeConfig;
  onIngredientChange: (category: keyof CupcakeConfig, value: string) => void;
  disabled: boolean;
}

const IngredientSelector = ({ cupcake, onIngredientChange, disabled }: IngredientSelectorProps) => {
  const ingredients = {
    base: [
      { value: "vanilla", label: "Vanilla", color: "bg-yellow-100" },
      { value: "chocolate", label: "Chocolate", color: "bg-amber-800" },
      { value: "strawberry", label: "Strawberry", color: "bg-pink-200" },
      { value: "red_velvet", label: "Red Velvet", color: "bg-red-600" }
    ],
    frosting: [
      { value: "pink", label: "Pink", color: "bg-pink-400" },
      { value: "white", label: "White", color: "bg-white" },
      { value: "chocolate", label: "Chocolate", color: "bg-amber-600" },
      { value: "cream", label: "Cream", color: "bg-yellow-50" },
      { value: "blue", label: "Blue", color: "bg-blue-400" },
      { value: "green", label: "Green", color: "bg-green-400" }
    ],
    topping: [
      { value: "sprinkles", label: "Sprinkles 🌈", color: "bg-gradient-to-r from-red-400 to-blue-400" },
      { value: "chocolate_chips", label: "Chocolate Chips 🍫", color: "bg-amber-700" },
      { value: "strawberry", label: "Strawberry 🍓", color: "bg-red-400" },
      { value: "nuts", label: "Nuts 🥜", color: "bg-yellow-700" },
      { value: "coconut", label: "Coconut 🥥", color: "bg-yellow-100" },
      { value: "oreo", label: "Oreo 🍪", color: "bg-gray-800" }
    ],
    decoration: [
      { value: "cherry", label: "Cherry 🍒", color: "bg-red-500" },
      { value: "candle", label: "Candle 🕯️", color: "bg-yellow-400" },
      { value: "flower", label: "Flower 🌸", color: "bg-pink-300" },
      { value: "heart", label: "Heart ❤️", color: "bg-red-400" },
      { value: "star", label: "Star ⭐", color: "bg-yellow-300" }
    ]
  };

  const categories = [
    { key: "base" as keyof CupcakeConfig, title: "Cake Base", icon: "🧁" },
    { key: "frosting" as keyof CupcakeConfig, title: "Frosting", icon: "🎨" },
    { key: "topping" as keyof CupcakeConfig, title: "Topping", icon: "✨" },
    { key: "decoration" as keyof CupcakeConfig, title: "Decoration", icon: "🎀" }
  ];

  return (
    <div className="bg-white rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-purple-800 mb-6">
        Choose Your Ingredients
      </h2>
      
      <div className="space-y-6">
        {categories.map((category) => (
          <div key={category.key}>
            <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span className="text-xl">{category.icon}</span>
              {category.title}
            </h3>
            
            <div className="grid grid-cols-2 gap-2">
              {ingredients[category.key].map((ingredient) => (
                <button
                  key={ingredient.value}
                  onClick={() => onIngredientChange(category.key, ingredient.value)}
                  disabled={disabled}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium
                    ${cupcake[category.key] === ingredient.value
                      ? "border-purple-600 bg-purple-50 text-purple-800 shadow-md"
                      : "border-gray-200 hover:border-purple-300 hover:bg-purple-50"
                    }
                    ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                  `}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ${ingredient.color}`} />
                    <span>{ingredient.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IngredientSelector;
