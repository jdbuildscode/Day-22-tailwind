function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <h2 className="text-green-400 text-xl font-bold">JD Builds</h2>
        <ul className="flex gap-8 list-none">
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About</a></li>
          <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Projects</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-10 py-24 text-center">
        <p className="text-green-400 text-lg mb-3">Hello I am</p>
        <h1 className="text-6xl font-bold mb-4">JD Builds</h1>
        <h2 className="text-3xl text-gray-400 font-normal mb-6">Frontend Developer</h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
          Building from zero to remote developer. 22 days in. No days missed.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-green-400 text-gray-950 px-7 py-3 rounded-lg font-bold hover:bg-green-300 transition-colors">
            View Projects
          </button>
          <button className="border border-green-400 text-green-400 px-7 py-3 rounded-lg hover:bg-green-400 hover:text-gray-950 transition-colors">
            Contact Me
          </button>
        </div>
      </section>

      {/* CARDS */}
      <section className="max-w-4xl mx-auto px-10 pb-24">
        <h2 className="text-2xl font-bold mb-8 text-center">Skills</h2>
        <div className="grid grid-cols-4 gap-5">

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-400 hover:-translate-y-1 transition-all">
            <div className="text-3xl mb-3">🌐</div>
            <h3 className="text-white font-bold mb-1">HTML</h3>
            <p className="text-gray-400 text-sm">Structure of the web</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-400 hover:-translate-y-1 transition-all">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="text-white font-bold mb-1">CSS</h3>
            <p className="text-gray-400 text-sm">Style and layout</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-400 hover:-translate-y-1 transition-all">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-white font-bold mb-1">JavaScript</h3>
            <p className="text-gray-400 text-sm">Logic and behaviour</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-400 hover:-translate-y-1 transition-all">
            <div className="text-3xl mb-3">⚛️</div>
            <h3 className="text-white font-bold mb-1">React</h3>
            <p className="text-gray-400 text-sm">Currently learning</p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default App