import { Card as CardType } from "../lib/deck";
import { Card } from "./Card";
import "./field.css";

type Props = {
  cards: CardType[];
  onCardClick: (index: number) => void;
  disabled: boolean;
};

export function Field({ cards, onCardClick, disabled }: Props) {
  return (
    <div className="cards-wrapper">
      {cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          onClick={() => onCardClick(index)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}