import { useEffect, useState } from 'react';
import './App.css';
import { Field } from './components/Field';
import { usePairs } from './Hooks/usePairs';

// значения для карточек
const VALUES = [1, 2, 3, 4, 5, 6, 7, 8];

// конфигурация сложности → время
const DIFFICULTY_TIME = {
  easy: 90,
  medium: 45,
  hard: 30,
} as const;

type Difficulty = keyof typeof DIFFICULTY_TIME;

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const gameTime = DIFFICULTY_TIME[difficulty];

  type BestResult = {
    spentTime: number;
    moves: number;
  };

  const [bestResult, setBestResult] = useState<BestResult | null>(null);


  const {
    cards,
    openCard,
    resetGame,
    moves,
    isWin,
    isGameOver,
    timeLeft,
    isTimerStarted,
    isLocked,
  } = usePairs(VALUES, gameTime);

  // класс таймера (как в JS-проекте)
  const timerClass =
    timeLeft < 11 ? 'timer timer--active' : 'timer';

  useEffect(() => {
    if (!isWin) return;

    const data = localStorage.getItem('pairs-best-result');
    if (!data) return;

    try {
      setBestResult(JSON.parse(data));
    } catch {
      setBestResult(null);
    }
  }, [isWin]);


  return (
    <div className="container">
      <h1>Игра в пары</h1>

      {/* выбор сложности */}
      <div className="level-container">
        <label className="level-label" htmlFor="level">
          Сложность:
        </label>

        <div className="select-wrapper">
          <select
            id="level"
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value as Difficulty)
            }
            disabled={isTimerStarted || isWin || isGameOver}
          >
            <option value="easy">Лёгкая</option>
            <option value="medium">Средняя</option>
            <option value="hard">Сложная</option>
          </select>
        </div>
      </div>

      {/* таймер */}
      <div className={timerClass}>
        Время: {timeLeft} сек
      </div>

      {/* игровое поле */}
      <Field
        cards={cards}
        onCardClick={openCard}
        disabled={isLocked || isGameOver || isWin}
      />

      {/* результат победы */}
      {isWin && (
        <div className="result result--win">
          Вы выиграли! {moves} ходов за {gameTime - timeLeft} сек
        </div>
      )}

      {isWin && bestResult && (
        <>
          <div className="result result--win">
            Лучший результат: {bestResult.spentTime} сек {bestResult.moves} ходов
          </div>
        </>
      )}

      {/* результат поражения */}
      {isGameOver && (
        <div className="result">
          Время вышло. Вы проиграли
        </div>
      )}

      <button className="button" onClick={resetGame}>
        Начать заново
      </button>
    </div>
  );
}

export default App;