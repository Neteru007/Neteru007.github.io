export const SIGNS = [
  { name: 'Овен', symbol: '♈︎' },
  { name: 'Телець', symbol: '♉︎' },
  { name: 'Близнюки', symbol: '♊︎' },
  { name: 'Рак', symbol: '♋︎' },
  { name: 'Лев', symbol: '♌︎' },
  { name: 'Діва', symbol: '♍︎' },
  { name: 'Терези', symbol: '♎︎' },
  { name: 'Скорпіон', symbol: '♏︎' },
  { name: 'Стрілець', symbol: '♐︎' },
  { name: 'Козоріг', symbol: '♑︎' },
  { name: 'Водолій', symbol: '♒︎' },
  { name: 'Риби', symbol: '♓︎' },
];
export const BODY_SYMBOLS: Record<string, string> = {
  Сонце: '☉',
  Місяць: '☽',
  Меркурій: '☿',
  Венера: '♀︎',
  Марс: '♂︎',
  Юпітер: '♃',
  Сатурн: '♄',
  Уран: '♅',
  Нептун: '♆',
  Плутон: '♇',
  'Північний вузол': '☊',
  Ліліт: '⚸',
};
export const signOf = (longitude: number) => SIGNS[Math.floor(longitude / 30) % 12];
/** Degrees and minutes within the sign, truncated as calculators do. */
export function degreeText(longitude: number): string {
  const minutes = Math.floor((longitude % 30) * 60);
  return `${Math.floor(minutes / 60)}°${String(minutes % 60).padStart(2, '0')}′`;
}
