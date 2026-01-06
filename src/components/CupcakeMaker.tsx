"use client";

import { useState } from "react";
import CupcakeDisplay from "./CupcakeDisplay";
import IngredientSelector from "./IngredientSelector";
import BakingProcess from "./BakingProcess";

export interface CupcakeConfig {
  base: string;
  frosting: string;
  topping: string;
  decoration: string;
}

const CupcakeMaker = () => {
  const [cupcake, setCupcake] = useState<CupcakeConfig>({
    base: "vanilla",
    frosting: "pink",
    topping: "sprinkles",
    decoration: "cherry"
  });
  
  const [isBaking, setIsBaking] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleIngredientChange = (category: keyof CupcakeConfig, value: string) => {
    setCupcake(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleBake = () => {
    setIsBaking(true);
    setShowResult(false);
    
    setTimeout(() => {
      setIsBaking(false);
      const newScore = calculateScore(cupcake);
      setScore(newScore);
      setShowResult(true);
    }, 3000);
  };

  const calculateScore = (config: CupcakeConfig): number => {
    let points = 0;
    
    const combinations = [
      { base: "chocolate", frosting: "chocolate", topping: "chocolate_chips", points: 100 },
      { base: "vanilla", frosting: "pink", topping: "sprinkles", points: 90 },
      { base: "strawberry", frosting: "white", topping: "strawberry", points: 85 },
      { base: "red_velvet", frosting: "cream", topping: "cherry", points: 95 }
    ];
    
    const match = combinations.find(
      combo => 
        combo.base === config.base &&
        combo.frosting === config.frosting &&
        combo.topping === config.topping
    );
    
    if (match) {
      points = match.points;
    } else {
      points = 50 + Math.floor(Math.random() * 30);
    }
    
    if (config.decoration) points += 10;
    
    return points;
  };

  const resetGame = () => {
    setCupcake({
      base: "vanilla",
      frosting: "pink",
      topping: "sprinkles",
      decoration: "cherry"
    });
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <CupcakeDisplay cupcake={cupcake} isBaking={isBaking} />
          {showResult && (
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <h3 className="text-2xl font-bold text-purple-800 mb-2">
                Your Cupcake Score!
              </h3>
              <p className="text-4xl font-bold text-pink-600 mb-4">{score}</p>
              <button
                onClick={resetGame}
                className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition-colors"
              >
                Create New Cupcake
              </button>
            </div>
          )}
        </div>
        
        <div className="space-y-6">
          <IngredientSelector
            cupcake={cupcake}
            onIngredientChange={handleIngredientChange}
            disabled={isBaking}
          />
          
          <BakingProcess
            onBake={handleBake}
            isBaking={isBaking}
            disabled={showResult}
          />
        </div>
      </div>
    </div>
  );
};

export default CupcakeMaker;
