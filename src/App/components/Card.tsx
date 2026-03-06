import type { Card as CardType } from "../lib/deck";

type Props = {
  card: CardType;
  onClick: () => void;
  disabled: boolean;
};

export function Card({ card, onClick, disabled }: Props) {
  const { isOpen, isSuccess, value } = card;

  // Базовый класс
  let className = "card";

  if (isSuccess) {
    className += " card--success";
  } else if (isOpen) {
    className += " card--open";
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      disabled={disabled || isOpen || isSuccess}
      aria-pressed={isOpen || isSuccess}
    >
      {(isOpen || isSuccess) && value}
    </button>
  );
}