import Home from "./pages/Home";

export default function App() {
  return (
    
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* <header className="bg-white border-b shadow-sm p-4">
        <h1 className="text-2xl font-bold text-center">GitHub Profile Viewer</h1>
      </header> */}

      <main className="min-h-screen bg-gradient-to-br from-purple-200 via-purple-500 to-indigo-800 text-gray-50 animate-gradient bg-[length:400%_400%]">
        <Home />
      </main>
      
      <footer className="text-center text-sm text-gray-500 py-4 border-t">
        Powered by React, Tailwind, & Vite
      </footer>
    </div>
  );
}
