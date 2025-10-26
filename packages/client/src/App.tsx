import { useState } from "react";
import { api } from "./api";
import { Symbol, SYMBOL_NAMES, SYMBOL_REWARDS } from "./types";
import SlotMachine from "./components/SlotMachine";
import "./App.css";

function App() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(0);
  const [symbols, setSymbols] = useState<(Symbol | "X")[]>(["X", "X", "X"]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [gameStarted, setGameStarted] = useState(false);
  const [cashedOut, setCashedOut] = useState(false);

  const startGame = async () => {
    try {
      const session = await api.startGame();
      setSessionId(session.sessionId);
      setCredits(session.credits);
      setGameStarted(true);
      setCashedOut(false);
      setMessage("Game started! You have 10 credits. Good luck!");
      setSymbols(["X", "X", "X"]);
    } catch (error) {
      setMessage("Error starting game. Please try again.");
    }
  };

  const spin = async () => {
    if (!sessionId || isSpinning || credits < 1) return;

    setIsSpinning(true);
    setMessage("Spinning...");
    setSymbols(["X", "X", "X"]);

    try {
      const result = await api.roll(sessionId);

      // Staggered reveal: 1s, 2s, 3s
      setTimeout(() => {
        setSymbols([result.symbols[0], "X", "X"]);
      }, 1000);

      setTimeout(() => {
        setSymbols([result.symbols[0], result.symbols[1], "X"]);
      }, 2000);

      setTimeout(() => {
        setSymbols(result.symbols);
        setCredits(result.credits);
        setIsSpinning(false);

        if (result.won) {
          setMessage(
            `🎉 You won ${result.reward} credits with ${
              SYMBOL_NAMES[result.symbols[0]]
            }! Total: ${result.credits}`
          );
        } else {
          setMessage(`No match. Credits remaining: ${result.credits}`);
        }

        if (result.credits < 1) {
          setMessage(`Game Over! You ran out of credits.`);
        }
      }, 3000);
    } catch (error) {
      setIsSpinning(false);
      setMessage("Error during spin. Please try again.");
    }
  };

  const cashOut = async () => {
    if (!sessionId || isSpinning) return;

    try {
      const result = await api.cashOut(sessionId);
      setCashedOut(true);
      setGameStarted(false);

      if (result.profit > 0) {
        setMessage(
          `💰 Cashed out! You won ${result.profit} credits! Final balance: ${result.finalCredits} credits.`
        );
      } else if (result.profit < 0) {
        setMessage(
          `Cashed out with ${result.finalCredits} credits. You lost ${Math.abs(
            result.profit
          )} credits. Better luck next time!`
        );
      } else {
        setMessage(
          `Cashed out even. Final balance: ${result.finalCredits} credits.`
        );
      }
    } catch (error) {
      setMessage("Error cashing out. Please try again.");
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🎰 Casino Jackpot</h1>

        {!gameStarted ? (
          <div className="start-section">
            <p className="description">
              Welcome to the slot machine! Match 3 symbols to win credits.
            </p>
            <div className="rewards-info">
              <h3>Rewards:</h3>
              <ul>
                <li>🍒 Cherry (C): {SYMBOL_REWARDS[Symbol.CHERRY]} credits</li>
                <li>🍋 Lemon (L): {SYMBOL_REWARDS[Symbol.LEMON]} credits</li>
                <li>🍊 Orange (O): {SYMBOL_REWARDS[Symbol.ORANGE]} credits</li>
                <li>
                  🍉 Watermelon (W): {SYMBOL_REWARDS[Symbol.WATERMELON]} credits
                </li>
              </ul>
            </div>
            <button className="btn btn-start" onClick={startGame}>
              Start Game (10 Credits)
            </button>
            {cashedOut && <p className="info-text">{message}</p>}
          </div>
        ) : (
          <>
            <div className="credits-display">
              <span className="credits-label">Credits:</span>
              <span className="credits-value">{credits}</span>
            </div>

            <SlotMachine symbols={symbols} isSpinning={isSpinning} />

            <div className="controls">
              <button
                className="btn btn-spin"
                onClick={spin}
                disabled={isSpinning || credits < 1}
              >
                {isSpinning ? "Spinning..." : "Pull Lever (1 Credit)"}
              </button>
              <button
                className="btn btn-cashout"
                onClick={cashOut}
                disabled={isSpinning}
              >
                Cash Out
              </button>
            </div>

            {message && <p className="message">{message}</p>}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
