import React, { useState, useRef } from "react";

export default function App() {
  const [showSecondLayer, setShowSecondLayer] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef(null);

  const handleNoClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;
    
    let newX, newY;
    let safeDistance = 200;
    let maxAttempts = 50;
    let attempt = 0;
    
    do {
      newX = Math.random() * maxX;
      newY = Math.random() * maxY;
      attempt++;
      
      // If we can't find a safe position after many attempts, allow any position
      if (attempt >= maxAttempts) break;
      
    } while (
      Math.abs(newX - (window.innerWidth / 2)) < safeDistance && 
      Math.abs(newY - (window.innerHeight / 2)) < safeDistance &&
      attempt < maxAttempts
    );
    
    setButtonPosition({ x: newX, y: newY });
  };

  const handleMouseMove = (e) => {
    if (noButtonRef.current) {
      const buttonRect = noButtonRef.current.getBoundingClientRect();
      const centerX = buttonRect.left + buttonRect.width / 2;
      const centerY = buttonRect.top + buttonRect.height / 2;
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      const distance = Math.sqrt(
        Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2)
      );
      
      if (distance < 100) {
        handleNoClick(e);
      }
    }
  };

  const handleYesClick = () => {
    setShowSecondLayer(true);
  };

  const handleBackClick = () => {
    setShowSecondLayer(false);
  };

  if (showSecondLayer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-400 via-red-500 to-red-600 flex items-center justify-center overflow-hidden relative">
        {/* Confetti Animation */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-yellow-300 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
          {[...Array(50)].map((_, i) => (
            <div
              key={i + 50}
              className="absolute w-2 h-2 bg-green-300 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
          {[...Array(50)].map((_, i) => (
            <div
              key={i + 100}
              className="absolute w-2 h-2 bg-red-300 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        <div className="text-center z-10 p-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-lg">
            ¡GRACIAS! 🎉
          </h1>
          <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-md mx-auto transform hover:scale-105 transition-transform duration-300">
            <img
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              alt="Delicious Pepperoni Pizza"
              className="w-full h-64 object-cover rounded-xl mb-6"
            />
            <p className="text-xl text-gray-700 font-semibold mb-6">
              ¡Sabía que dirías que sí! 🍕
            </p>
            <button
              onClick={handleBackClick}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4"
      onMouseMove={handleMouseMove}
    >
      <div className="text-center z-10">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-12 drop-shadow-lg">
          ¿Me compras una pizza?
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
          <button
            onClick={handleYesClick}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-300 z-20"
          >
            ¡Sí!
          </button>
          
          <button
            ref={noButtonRef}
            onClick={handleNoClick}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-red-300 whitespace-nowrap cursor-pointer z-10"
            style={{
              position: 'absolute',
              left: `${buttonPosition.x}px`,
              top: `${buttonPosition.y}px`,
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}