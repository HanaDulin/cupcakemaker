import CupcakeMaker from "@/components/CupcakeMaker";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-800 mb-2">Cupcake Maker Game</h1>
          <p className="text-purple-600">Create your perfect cupcake!</p>
        </header>
        <CupcakeMaker />
      </div>
    </div>
  );
}
