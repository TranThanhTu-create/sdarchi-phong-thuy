import { Direction, Gender, UserInput, AnalysisResult, DirectionInfo } from '../types';
import { LucideIcon } from 'lucide-react';

// Maps mapping numbers to Trigrams (Quái)
const TRIGRAMS: Record<number, { name: string; element: string; group: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh' }> = {
  1: { name: 'Khảm', element: 'Thủy', group: 'Đông Tứ Mệnh' },
  2: { name: 'Khôn', element: 'Thổ', group: 'Tây Tứ Mệnh' },
  3: { name: 'Chấn', element: 'Mộc', group: 'Đông Tứ Mệnh' },
  4: { name: 'Tốn', element: 'Mộc', group: 'Đông Tứ Mệnh' },
  5: { name: 'Trung Cung', element: 'Thổ', group: 'Tây Tứ Mệnh' }, // Handling specialized below
  6: { name: 'Càn', element: 'Kim', group: 'Tây Tứ Mệnh' },
  7: { name: 'Đoài', element: 'Kim', group: 'Tây Tứ Mệnh' },
  8: { name: 'Cấn', element: 'Thổ', group: 'Tây Tứ Mệnh' },
  9: { name: 'Ly', element: 'Hỏa', group: 'Đông Tứ Mệnh' },
};

// Good stars: Sinh Khí, Thiên Y, Diên Niên, Phục Vị
// Bad stars: Tuyệt Mệnh, Ngũ Quỷ, Lục Sát, Họa Hại

const DIRECTION_MAP: Record<number, Record<string, string>> = {
  1: { // Khảm
    'Đông Nam': 'Sinh Khí', 'Đông': 'Thiên Y', 'Nam': 'Diên Niên', 'Bắc': 'Phục Vị',
    'Tây Nam': 'Tuyệt Mệnh', 'Đông Bắc': 'Ngũ Quỷ', 'Tây Bắc': 'Lục Sát', 'Tây': 'Họa Hại'
  },
  2: { // Khôn
    'Đông Bắc': 'Sinh Khí', 'Tây': 'Thiên Y', 'Tây Bắc': 'Diên Niên', 'Tây Nam': 'Phục Vị',
    'Bắc': 'Tuyệt Mệnh', 'Đông Nam': 'Ngũ Quỷ', 'Nam': 'Lục Sát', 'Đông': 'Họa Hại'
  },
  3: { // Chấn
    'Nam': 'Sinh Khí', 'Bắc': 'Thiên Y', 'Đông Nam': 'Diên Niên', 'Đông': 'Phục Vị',
    'Tây': 'Tuyệt Mệnh', 'Tây Bắc': 'Ngũ Quỷ', 'Đông Bắc': 'Lục Sát', 'Tây Nam': 'Họa Hại'
  },
  4: { // Tốn
    'Bắc': 'Sinh Khí', 'Nam': 'Thiên Y', 'Đông': 'Diên Niên', 'Đông Nam': 'Phục Vị',
    'Đông Bắc': 'Tuyệt Mệnh', 'Tây Nam': 'Ngũ Quỷ', 'Tây': 'Lục Sát', 'Tây Bắc': 'Họa Hại'
  },
  6: { // Càn
    'Tây': 'Sinh Khí', 'Đông Bắc': 'Thiên Y', 'Tây Nam': 'Diên Niên', 'Tây Bắc': 'Phục Vị',
    'Nam': 'Tuyệt Mệnh', 'Đông': 'Ngũ Quỷ', 'Bắc': 'Lục Sát', 'Đông Nam': 'Họa Hại'
  },
  7: { // Đoài
    'Tây Bắc': 'Sinh Khí', 'Tây Nam': 'Thiên Y', 'Đông Bắc': 'Diên Niên', 'Tây': 'Phục Vị',
    'Đông': 'Tuyệt Mệnh', 'Nam': 'Ngũ Quỷ', 'Đông Nam': 'Lục Sát', 'Bắc': 'Họa Hại'
  },
  8: { // Cấn
    'Tây Nam': 'Sinh Khí', 'Tây Bắc': 'Thiên Y', 'Tây': 'Diên Niên', 'Đông Bắc': 'Phục Vị',
    'Đông Nam': 'Tuyệt Mệnh', 'Bắc': 'Ngũ Quỷ', 'Đông': 'Lục Sát', 'Nam': 'Họa Hại'
  },
  9: { // Ly
    'Đông': 'Sinh Khí', 'Đông Nam': 'Thiên Y', 'Bắc': 'Diên Niên', 'Nam': 'Phục Vị',
    'Tây Bắc': 'Tuyệt Mệnh', 'Tây': 'Ngũ Quỷ', 'Tây Nam': 'Lục Sát', 'Đông Bắc': 'Họa Hại'
  },
};

const COLORS: Record<string, { main: string[]; avoid: string[] }> = {
  'Kim': { main: ['Trắng', 'Xám', 'Ghi', 'Vàng sẫm', 'Nâu đất'], avoid: ['Đỏ', 'Hồng', 'Cam', 'Tím'] },
  'Mộc': { main: ['Xanh lục', 'Đen', 'Xanh nước biển'], avoid: ['Trắng', 'Xám', 'Ghi'] },
  'Thủy': { main: ['Đen', 'Xanh nước biển', 'Trắng', 'Xám'], avoid: ['Vàng sẫm', 'Nâu đất'] },
  'Hỏa': { main: ['Đỏ', 'Hồng', 'Tím', 'Xanh lục'], avoid: ['Đen', 'Xanh nước biển'] },
  'Thổ': { main: ['Vàng', 'Nâu đất', 'Đỏ', 'Hồng', 'Tím'], avoid: ['Xanh lục'] },
};

function calculateKuaNumber(year: number, gender: Gender): number {
  const sumDigits = (num: number) => {
    let sum = 0;
    while (num > 0 || sum > 9) {
      if (num === 0) {
        num = sum;
        sum = 0;
      }
      sum += num % 10;
      num = Math.floor(num / 10);
    }
    return sum;
  };

  const reducedYear = sumDigits(year);
  let kua = 0;

  if (gender === Gender.MALE) {
    kua = year < 2000 ? 11 - reducedYear : 10 - reducedYear;
  } else {
    kua = year < 2000 ? reducedYear + 4 : reducedYear + 5;
  }

  // Reduce again if result is double digit (unlikely with this formula but safe) or negative/zero adjustments
  while (kua > 9) kua -= 9;
  if (kua <= 0) kua += 9;

  // Special cases for 5
  if (kua === 5) {
    return gender === Gender.MALE ? 2 : 8;
  }
  return kua;
}

export const analyzeFengShui = (input: UserInput): AnalysisResult => {
  const birthYear = parseInt(input.year);
  const kuaNumber = calculateKuaNumber(birthYear, input.gender);
  const trigram = TRIGRAMS[kuaNumber];
  
  const directions = DIRECTION_MAP[kuaNumber];
  
  const goodStars = ['Sinh Khí', 'Thiên Y', 'Diên Niên', 'Phục Vị'];
  const badStars = ['Tuyệt Mệnh', 'Ngũ Quỷ', 'Lục Sát', 'Họa Hại'];

  const goodDirs: DirectionInfo[] = [];
  const badDirs: DirectionInfo[] = [];
  const goodDirsList: string[] = [];

  Object.entries(directions).forEach(([dir, star]) => {
    if (goodStars.includes(star)) {
      goodDirs.push({ direction: dir, meaning: star, quality: 'Tốt' });
      goodDirsList.push(dir);
    } else {
      badDirs.push({ direction: dir, meaning: star, quality: 'Xấu' });
    }
  });

  // Specific Logic
  const houseDirStatus = goodDirsList.includes(input.houseDirection) ? 'Tốt' : 'Không hợp';

  return {
    menhQua: `${trigram.name} (${trigram.element})`,
    group: trigram.group,
    goodDirections: goodDirs,
    badDirections: badDirs,
    kitchen: {
      title: 'Hướng Bếp',
      icon: null, // Set in component
      type: 'neutral',
      recommendation: `Mặt bếp nên nhìn về: ${goodDirs[0].direction} (Sinh Khí) hoặc ${goodDirs[1].direction} (Thiên Y)`,
      details: 'Nguyên tắc "Tọa Hung Hướng Cát": Đặt bếp ở hướng xấu nhưng mặt bếp (nút vặn/cửa lò) phải nhìn về hướng tốt để đốt cháy điều xấu, đón điều lành.'
    },
    toilet: {
      title: 'Nhà Vệ Sinh',
      icon: null,
      type: 'neutral',
      recommendation: `Nên đặt tại: ${badDirs[1].direction} (Ngũ Quỷ) hoặc ${badDirs[0].direction} (Tuyệt Mệnh)`,
      details: 'Nguyên tắc "Lấy độc trị độc": Đặt khu vệ sinh ở các hướng xấu nhất của ngôi nhà để trấn áp các luồng khí hung.'
    },
    door: {
      title: 'Cửa Chính',
      icon: null,
      type: houseDirStatus === 'Tốt' ? 'good' : 'bad',
      recommendation: `Hướng hiện tại: ${input.houseDirection} - ${houseDirStatus}`,
      details: houseDirStatus === 'Tốt' 
        ? 'Hướng nhà hiện tại phù hợp với mệnh trạch của gia chủ, giúp đón vượng khí.' 
        : `Hướng nhà hiện tại chưa tối ưu. Nên dùng màu sắc thảm cửa hoặc vật phẩm phong thủy thuộc hành ${trigram.element} để hóa giải.`
    },
    altar: {
      title: 'Bàn Thờ',
      icon: null,
      type: 'good',
      recommendation: `Nên tọa tại: ${goodDirs[2].direction} (Diên Niên) hoặc ${goodDirs[3].direction} (Phục Vị)`,
      details: 'Bàn thờ cần "Tọa Cát Hướng Cát". Đặt ở vị trí vững chãi, trang nghiêm và nhìn về hướng tốt để gia đạo bình an.'
    },
    colors: {
      element: trigram.element,
      mainColors: COLORS[trigram.element].main,
      avoidColors: COLORS[trigram.element].avoid
    }
  };
};