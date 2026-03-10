export default function ProductPage() {
  return (
    <main className="min-h-screen bg-black text-white px-10 py-20">

      <h1 className="text-5xl font-bold mb-6">
        Cards Against Humanity – More Cards
      </h1>

      <p className="text-gray-400 mb-10 max-w-xl">
        The More Cards expansion pack adds hundreds of new cards to your
        Cards Against Humanity game, making your game nights even more
        ridiculous.
      </p>

      <div className="bg-white text-black p-6 rounded-lg max-w-sm">
        <h2 className="text-2xl font-bold mb-2">
          Expansion Pack
        </h2>

        <p className="mb-4">
          Includes 300 brand new cards.
        </p>

        <p className="font-bold text-xl mb-4">
          $25
        </p>

        <button className="bg-black text-white px-6 py-2 rounded">
          Add to Cart
        </button>
      </div>

    </main>
  );
}