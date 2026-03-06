import { useEffect, useRef, useState } from 'react';
import { Card, makeDeck } from '../lib/deck';

const STORAGE_KEY = 'pairs-best-result';

type BestResult = {
  spentTime: number;
  moves: number;
};

function getBestResult(): BestResult | null {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return null;

  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

function setBestResult(result: BestResult) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
}

export function usePairs(values: number[], totalTime: number) {
  // колода
  const [cards, setCards] = useState<Card[]>(() => makeDeck(values));

  // выбор карт
  const [firstIndex, setFirstIndex] = useState<number | null>(null);
  const [secondIndex, setSecondIndex] = useState<number | null>(null);

  // состояние игры
  const [isLocked, setIsLocked] = useState(false);
  const [moves, setMoves] = useState(0);

  // таймер
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [isTimerStarted, setIsTimerStarted] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const timerRef = useRef<number | null>(null);

  // запуск таймера с первого клика
  function startTimer() {
    if (isTimerStarted) return;

    setIsTimerStarted(true);
    timerRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (timerRef.current !== null) {
            clearInterval(timerRef.current);
          }
          setIsGameOver(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  // клик по карте
  function openCard(index: number) {
    if (isLocked || isGameOver || isWin) return;

    startTimer();

    const card = cards[index];
    if (card.isOpen || card.isSuccess) return;

    const updatedCards = [...cards];
    updatedCards[index] = { ...card, isOpen: true };
    setCards(updatedCards);

    if (firstIndex === null) {
      setFirstIndex(index);
      return;
    }

    if (secondIndex === null) {
      setSecondIndex(index);
      setMoves((m) => m + 1);
    }
  }

  // сравнение карт
  useEffect(() => {
    if (firstIndex === null || secondIndex === null) return;

    setIsLocked(true);

    const firstCard = cards[firstIndex];
    const secondCard = cards[secondIndex];
    const isMatch = firstCard.value === secondCard.value;

    const timeoutId = setTimeout(() => {
      setCards((prev) => {
        const next = [...prev];

        if (isMatch) {
          next[firstIndex] = { ...next[firstIndex], isSuccess: true };
          next[secondIndex] = { ...next[secondIndex], isSuccess: true };
        } else {
          next[firstIndex] = { ...next[firstIndex], isOpen: false };
          next[secondIndex] = { ...next[secondIndex], isOpen: false };
        }

        return next;
      });

      setFirstIndex(null);
      setSecondIndex(null);
      setIsLocked(false);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [firstIndex, secondIndex, cards]);

  // победа
  const isWin =
    cards.length > 0 && cards.every((card) => card.isSuccess);

  // сохранение лучшего результата
  useEffect(() => {
    if (!isWin) return;

    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
    }

    const spentTime = totalTime - timeLeft;
    const current: BestResult = { spentTime, moves };
    const prev = getBestResult();

    let shouldSave = false;

    if (!prev) {
      shouldSave = true;
    } else if (current.spentTime < prev.spentTime) {
      shouldSave = true;
    } else if (
      current.spentTime === prev.spentTime &&
      current.moves < prev.moves
    ) {
      shouldSave = true;
    }

    if (shouldSave) {
      setBestResult(current);
    }
  }, [isWin]);

  // reset игры
  function resetGame() {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
    }
    timerRef.current = null;

    setCards(makeDeck(values));
    setFirstIndex(null);
    setSecondIndex(null);
    setIsLocked(false);
    setMoves(0);

    setTimeLeft(totalTime);
    setIsTimerStarted(false);
    setIsGameOver(false);
  }

  // reset при смене времени (сложности)
  useEffect(() => {
    resetGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalTime]);

  // cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return {
    cards,
    moves,
    isLocked,
    isWin,
    isGameOver,
    timeLeft,
    isTimerStarted,
    openCard,
    resetGame,
  };
}