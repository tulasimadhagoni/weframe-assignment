export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-700">
        <h1 className="text-xl font-bold">Cards Against Humanity</h1>

        <div className="space-x-6 text-sm">
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center mt-32 px-6">
        <h2 className="text-5xl font-bold mb-6">
          Cards Against Humanity Clone
        </h2>

        <p className="text-gray-400 mb-8">
          A fun party game for horrible people.
        </p>

        <a href="/products/more-cah">
          <button className="bg-white text-black px-6 py-3 rounded font-semibold">
          Buy Now
          </button>
        </a>
      </section>

      {/* Product Section */}
      <section className="mt-32 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-12 text-center">
          Our Products
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white text-black p-6 rounded-lg">
            <h4 className="text-xl font-bold mb-2">Base Game</h4>
            <p className="text-sm mb-4">
              The original party game for horrible people.
            </p>
            <button className="bg-black text-white px-4 py-2 rounded">
              Buy
            </button>
          </div>

          <div className="bg-white text-black p-6 rounded-lg">
            <h4 className="text-xl font-bold mb-2">Expansion Pack</h4>
            <p className="text-sm mb-4">
              More cards to make your game even worse.
            </p>
            <button className="bg-black text-white px-4 py-2 rounded">
              Buy
            </button>
          </div>

          <div className="bg-white text-black p-6 rounded-lg">
            <h4 className="text-xl font-bold mb-2">Family Edition</h4>
            <p className="text-sm mb-4">
              A version for slightly less horrible people.
            </p>
            <button className="bg-black text-white px-4 py-2 rounded">
              Buy
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="mt-32 text-center text-gray-500 pb-10">
        <p>© 2026 Cards Against Humanity Clone</p>
      </footer>

    </main>
  );
}