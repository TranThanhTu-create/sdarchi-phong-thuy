export enum Gender {
  MALE = 'Nam',
  FEMALE = 'Nữ',
}

export enum Direction {
  NORTH = 'Bắc',
  SOUTH = 'Nam',
  EAST = 'Đông',
  WEST = 'Tây',
  NORTH_EAST = 'Đông Bắc',
  NORTH_WEST = 'Tây Bắc',
  SOUTH_EAST = 'Đông Nam',
  SOUTH_WEST = 'Tây Nam',
}

export interface UserInput {
  day: string;
  month: string;
  year: string;
  gender: Gender;
  houseDirection: Direction;
}

export interface DirectionInfo {
  direction: string;
  meaning: string;
  quality: 'Tốt' | 'Xấu' | 'Trung bình';
}

export interface Advice {
  title: string;
  icon: React.ReactNode;
  recommendation: string;
  details: string;
  type: 'good' | 'bad' | 'neutral';
}

export interface ColorPalette {
  element: string;
  mainColors: string[];
  avoidColors: string[];
}

export interface AnalysisResult {
  menhQua: string; // e.g., "Càn (Kim)"
  group: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh';
  goodDirections: DirectionInfo[];
  badDirections: DirectionInfo[];
  kitchen: Advice;
  toilet: Advice;
  door: Advice;
  altar: Advice;
  colors: ColorPalette;
}