import { useState } from 'react'

function App() {
  const [color, setColor] = useState("black")

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: color }}>

      {/* Buttons floating at the bottom */}
      <div className="fixed bottom-12 inset-x-0 flex justify-center">
        
        <div className="flex gap-4 bg-white px-6 py-3 rounded-lg shadow-lg">
          <button
            onClick={() => setColor("red")}
            className="py-2 px-4 bg-red-500 text-white rounded-lg"
          >
            Red
          </button>
          <button
            onClick={() => setColor("blue")}
            className="py-2 px-4 bg-blue-500 text-white rounded-lg"
          >
            Blue
          </button>
          <button
            onClick={() => setColor("green")}
            className="py-2 px-4 bg-green-500 text-white rounded-lg"
          >
            Green
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
