import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import './App.css';

/* ===========================================================
   IMPORTACIÓN DE IMÁGENES DESDE SRC/ASSETS
=========================================================== */
import snoopy1 from './assets/Snoopy_1.gif';
import snoopy2 from './assets/Snoopy_2.gif';
import snoopy3 from './assets/Snoopy_3.gif';
import snoopy4 from './assets/Snoopy_4.gif';
import snoopy5 from './assets/Snoopy_5.gif';
import snoopy6 from './assets/Snoopy_6.gif';
import snoopy7 from './assets/Snoopy_7.gif';
import snoopy8 from './assets/Snoopy_8.gif';
import snoopy9 from './assets/Snoopy_9.gif';
import snoopy10 from './assets/Snoopy_10.jpg';

// Array con las imágenes de la secuencia de preguntas (primeros 6 GIFs)
const SNOOPY_QUESTION_IMAGES = [snoopy1, snoopy2, snoopy3, snoopy4, snoopy5, snoopy6];

// Array con las imágenes del carrusel final (últimos 4: 7, 8, 9, 10)
const SUCCESS_IMAGES = [snoopy7, snoopy8, snoopy9, snoopy10];

// Las frases para los intentos del botón NO
const PHRASES = [
  "No",
  "¿Estás segura? 🥺",
  "Piénsalo bien, Andrea...",
  "¡Pero si somos el mejor equipo! 💜",
  "Los chocolates te esperan... 🍫",
  "¡Me rompes el corazón! 💔",
  "Ya no hay vuelta atrás... ❤️"
];

function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [successImageIndex, setSuccessImageIndex] = useState(0);
  const [showHearts, setShowHearts] = useState(false);

  const maxNoClicks = 6; // Límite de clicks en NO

  const handleNoClick = () => {
    if (noCount < maxNoClicks) {
      setNoCount(noCount + 1);
      
      // Efecto de confetti triste cada vez que presiona NO
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#6c5ce7', '#a29bfe'],
        scalar: 0.8
      });
    }
  };

  const handleYesClick = () => {
    setYesPressed(true);
    setShowHearts(true);
    
    // Confetti explosivo cuando dice SÍ
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#9b59b6', '#3498db', '#e74c3c', '#f39c12']
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#9b59b6', '#3498db', '#e74c3c', '#f39c12']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    
    frame();
  };

  // Carrusel de imágenes de éxito cada 3 segundos
  useEffect(() => {
    let interval;
    if (yesPressed) {
      interval = setInterval(() => {
        setSuccessImageIndex((prevIndex) => (prevIndex + 1) % SUCCESS_IMAGES.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [yesPressed]);

  // Corazones flotantes de fondo
  useEffect(() => {
    let interval;
    if (showHearts) {
      interval = setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '💜';
        heart.className = 'floating-heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        document.querySelector('.valentine-container').appendChild(heart);
        
        setTimeout(() => heart.remove(), 6000);
      }, 300);
    }
    return () => clearInterval(interval);
  }, [showHearts]);

  // Lógica para el tamaño del botón Sí (crece progresivamente)
  const isLastChance = noCount === maxNoClicks;
  const yesButtonScale = 1 + (noCount * 0.25); // Crece un 25% por cada NO
  const yesButtonFontSize = 1 + (noCount * 0.15); // Font crece también

  // Texto del botón No
  const getNoButtonText = () => {
    return PHRASES[Math.min(noCount, PHRASES.length - 1)];
  };

  // Selección de la imagen de pregunta actual
  const currentSnoopyQuestionImage = SNOOPY_QUESTION_IMAGES[Math.min(noCount, SNOOPY_QUESTION_IMAGES.length - 1)];

  return (
    <div className="valentine-container">
      <div className="content-wrapper">
        {yesPressed ? (
          /* --- ESTADO: ELLA DIJO SÍ --- */
          <div className="success-container">
            <div className="success-image-container">
              <img 
                src={SUCCESS_IMAGES[successImageIndex]} 
                alt="Snoopy feliz" 
                className="snoopy-img success-img-anim"
                key={successImageIndex} 
              />
            </div>
            <h1 className="success-text animate-text">
              ¡Sabía que dirías que SÍ, Andrea! 💜
            </h1>
            <p className="sub-text animate-text-delay">
              Nos vemos el 14 de febrero.
            </p>
            <p className="sub-text-love animate-text-delay-2">
              Te quiero muchísimo ❤️
            </p>
            <div className="celebration-banner">
              <span className="banner-emoji">🎉</span>
              <span className="banner-emoji">💝</span>
              <span className="banner-emoji">🌹</span>
            </div>
          </div>
        ) : (
          /* --- ESTADO: PREGUNTA --- */
          <div className="question-container">
            <div className="image-container">
              <img 
                src={currentSnoopyQuestionImage}
                alt={`Snoopy etapa ${noCount + 1}`} 
                className="snoopy-img question-img-anim"
                key={noCount}
              />
            </div>
            
            <h1 className="question-text">
              {isLastChance 
                ? "¡Solo queda una opción, Andrea! 💜" 
                : "¿Quieres ser mi San Valentín?"}
            </h1>
            
            <div className="buttons-container">
              <button
                className={`yes-button ${isLastChance ? 'final-giant-button' : ''}`}
                style={{ 
                  transform: `scale(${yesButtonScale})`,
                  fontSize: `${yesButtonFontSize}rem`,
                  zIndex: isLastChance ? 1000 : 10
                }}
                onClick={handleYesClick}
              >
                {isLastChance ? '💜 ¡SÍ! 💜' : '¡SÍ, CLARO!'}
              </button>

              {!isLastChance && (
                <button
                  className="no-button"
                  onClick={handleNoClick}
                  style={{
                    opacity: noCount >= maxNoClicks ? 0 : 1,
                    pointerEvents: noCount >= maxNoClicks ? 'none' : 'auto'
                  }}
                >
                  {getNoButtonText()}
                </button>
              )}
            </div>

            {noCount > 2 && !isLastChance && (
              <p className="hint-text">
                El botón azul se ve cada vez mejor... 💙
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;