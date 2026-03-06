export type Card = {
  id: string;
  value: number;
  isOpen: boolean;
  isSuccess: boolean;
};
function shuffle<T>(array: T[]): T[] {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function makeDeck(values: number[]): Card[] {
  const doubled = values.flatMap((value) => [value, value]);

  return shuffle(doubled).map((value, index) => ({
    id: `${value}-${index}`,
    value,
    isOpen: false,
    isSuccess: false,
  }));
}
