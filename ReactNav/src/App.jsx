import Navbar from './Navbar';

function App() {
  return (
    <div>
      <Navbar />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Bienvenido a Mi App</h1>
          <p className="text-lg text-gray-600">Aquí inicia tu contenido principal.</p>
        </div>
      </main>
    </div>
  );
}

export default App;