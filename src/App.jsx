import React, {useEffect, useRef, useState} from "react";
import "./styles/App.css"

const INITIAL_CIRCLES = 3;

function App() {
    const [circleCount, setCircleCount] = useState(INITIAL_CIRCLES);
    const [circles, setCircles] = useState([]);
    const [isRevealed, setIsRevealed] = useState(false);
    const [currentExpected, setCurrentExpected] = useState(1);
    const [message, setMessage] = useState("Clique sur 'Nouvelle partie' pour commencer");
    const [isPlaying, setIsPlaying] = useState(false);
    const hideTimeoutRef = useRef(null);

    const displayDuration = (circleCount ) * 1000;

    const generateCircles = () => {
        const numbers = Array.from({length: circleCount}, (_, i) => i + 1);
        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }
        setCircles(numbers.map((num, index) => ({id: index, number: num})));
    };

    const startRound = () => {
        if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        generateCircles();
        setIsRevealed(true);
        setCurrentExpected(1);
        setIsPlaying(true);
        setMessage(`Mémorise : ${(displayDuration / 1000)} secondes`);

        hideTimeoutRef.current = setTimeout(() => {
            setIsRevealed(false);
            setMessage("À toi de jouer !");
        }, displayDuration);
    };
    const handleCircleClick = (circle) => {
        if (!isPlaying || isRevealed) return;

        if (circle.number === currentExpected) {
            if (currentExpected === circleCount) {
                setMessage("Bravo ! Round suivant !");
                setIsPlaying(false);
                setCircleCount(prev => prev + 1);
            } else {
                setCurrentExpected(prev => prev + 1);
                setMessage(`Prochain : ${currentExpected + 1}`);
            }
        } else {
            setMessage("Raté ! Retour au début");
            setIsPlaying(false);
            setCircleCount(INITIAL_CIRCLES);
        }
    };

    useEffect(() => {
        return () => clearTimeout(hideTimeoutRef.current);
    }, []);

    useEffect(() => {
        if (!isPlaying) startRound();
    }, [circleCount, isPlaying, startRound]);

    return (
        <div className="game-container">
            <h1 className="game-title">Memory Sequence</h1>

            <p className="game-message">{message}</p>

            <div className="circles-grid" style={{gridTemplateColumns: `repeat(${Math.ceil(circleCount / 2)}, 80px)`}}>
                {circles.map((circle) => (
                    <button
                        key={circle.id}
                        className="circle"
                        onClick={() => handleCircleClick(circle)}
                        disabled={!isPlaying}
                    >
                        {isRevealed ? circle.number : "?"}
                    </button>
                ))}
            </div>

            {isPlaying && !isRevealed && (
                <p className="hint">
                    Numéro attendu : <strong>{currentExpected}</strong><br/>
                    Niveau : <strong>{circleCount - INITIAL_CIRCLES + 1}</strong>
                </p>
            )}
        </div>
    );
}

export default App;
