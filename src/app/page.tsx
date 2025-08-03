export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🌍 iSpeak Africa Languages
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Connect and communicate across African languages
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-2xl mb-4">🗣️</div>
            <h3 className="text-xl font-semibold mb-2">Learn Languages</h3>
            <p className="text-gray-600">Discover and learn African languages with interactive lessons</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-2xl mb-4">🌐</div>
            <h3 className="text-xl font-semibold mb-2">Translate</h3>
            <p className="text-gray-600">Translate between African languages instantly</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-2xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2">Community</h3>
            <p className="text-gray-600">Connect with speakers from across Africa</p>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all">
            Get Started
          </button>
        </div>
      </div>
    </main>
  )
}
