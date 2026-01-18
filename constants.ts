import { Direction } from './types';

export const DIRECTIONS = [
  Direction.NORTH,
  Direction.SOUTH,
  Direction.EAST,
  Direction.WEST,
  Direction.NORTH_EAST,
  Direction.NORTH_WEST,
  Direction.SOUTH_EAST,
  Direction.SOUTH_WEST,
];

export const DAYS = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
export const MONTHS = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
export const YEARS = Array.from({ length: 100 }, (_, i) => (new Date().getFullYear() - i).toString());

// Mapping for Icon usage (SVGs will be in components)
export const ELEMENT_COLORS: Record<string, string> = {
  'Kim': 'text-gray-300',
  'Mộc': 'text-green-500',
  'Thủy': 'text-blue-500',
  'Hỏa': 'text-red-500',
  'Thổ': 'text-yellow-600',
};
