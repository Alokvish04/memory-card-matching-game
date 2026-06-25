import { useEffect, useState } from "react";
import "./styles/App.scss";
import Card from "./components/Card";

const SYMBOLS = ["🍎","🍌","🍇","🍉","🍒","🍋","🍍","🥝"];

function createShuffledDeck() {
  const cards = SYMBOLS.flatMap((symbol, index) => ([
    { id: index * 2, symbol, matched: false },
    { id: index * 2 + 1, symbol, matched: false }
  ]));
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function App() {
  const [cards, setCards] = useState(() => createShuffledDeck());
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    let id;
    if (isRunning && !isWon) {
      id = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(id);
  }, [isRunning, isWon]);

  useEffect(() => {
    if (cards.every((card) => card.matched)) {
      if (!isWon && moves > 0) {
        setIsWon(true);
        setIsRunning(false);
      }
    }
  }, [cards, moves, isWon]);

  const handleChoice = (card) => {
    if (!isRunning) setIsRunning(true);
    if (disabled) return;
    if (card === firstChoice || card.matched) return;

    firstChoice ? setSecondChoice(card) : setFirstChoice(card);
  };

  useEffect(() => {
    if (!firstChoice || !secondChoice) return;

    setDisabled(true);
    if (firstChoice.symbol === secondChoice.symbol) {
      setCards((prev) =>
        prev.map((card) =>
          card.symbol === firstChoice.symbol ? { ...card, matched: true } : card
        )
      );
      resetTurn();
    } else {
      setTimeout(() => {
        resetTurn();
      }, 800);
    }
    setMoves((m) => m + 1);
  }, [firstChoice, secondChoice]);

  const resetTurn = () => {
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
  };

  const handleRestart = () => {
    setCards(createShuffledDeck());
    setFirstChoice(null);
    setSecondChoice(null);
    setMoves(0);
    setSeconds(0);
    setIsRunning(false);
    setIsWon(false);
  };

  const formatTime = (total) => {
    const m = String(Math.floor(total / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Memory Card Matching Game</h1>
        <div className="stats">
          <span>Moves: {moves}</span>
          <span>Time: {formatTime(seconds)}</span>
        </div>
        <button onClick={handleRestart}>Restart Game</button>
      </header>

      <main className="grid">
        {cards.map((card) => {
          const flipped =
            card.matched ||
            card.id === firstChoice?.id ||
            card.id === secondChoice?.id;
          return (
            <Card
              key={card.id}
              card={card}
              flipped={flipped}
              disabled={disabled}
              onClick={handleChoice}
            />
          );
        })}
      </main>

      {isWon && (
        <div className="overlay">
          <div className="modal">
            <h2>Congratulations! You Won 🎉</h2>
            <p>Time: {formatTime(seconds)}</p>
            <p>Total moves: {moves}</p>
            <button onClick={handleRestart}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;