import React from 'react';
import { AnalysisResult, UserInput } from '../types';
import ResultCard from './ResultCard';
import { Flame, Droplets, DoorOpen, Home, RefreshCw, Palette, Info } from 'lucide-react';

interface Props {
  result: AnalysisResult;
  input: UserInput;
  onReset: () => void;
}

const ResultView: React.FC<Props> = ({ result, input, onReset }) => {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Header Summary */}
      <div className="bg-gradient-to-br from-card to-[#06140e] border border-primary/30 rounded-2xl p-6 md:p-8 text-center relative overflow-hidden shadow-[0_0_30px_rgba(34,197,94,0.1)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80 shadow-[0_0_10px_#22C55E]"></div>
        
        <h2 className="text-2xl md:text-3xl font-bold text-textMain mb-2 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          Kết Quả Phân Tích Phong Thủy
        </h2>
        <p className="text-textSec mb-6">
          Sinh năm {input.year} • {input.gender} • Mệnh {result.menhQua} • {result.group}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {result.goodDirections.slice(0, 4).map((d, i) => (
                <div key={i} className="bg-main/50 rounded-lg p-3 border border-borderSoft shadow-[0_0_10px_rgba(0,0,0,0.2)]">
                    <p className="text-accent font-bold text-lg drop-shadow-[0_0_5px_rgba(74,222,128,0.5)]">{d.direction}</p>
                    <p className="text-textSec text-xs uppercase tracking-wider">{d.meaning}</p>
                </div>
            ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="hover:scale-[1.02] transition-transform duration-300 h-full">
            <ResultCard data={result.kitchen} icon={<Flame className="w-6 h-6" />} />
        </div>
        <div className="hover:scale-[1.02] transition-transform duration-300 h-full">
            <ResultCard data={result.door} icon={<DoorOpen className="w-6 h-6" />} />
        </div>
        <div className="hover:scale-[1.02] transition-transform duration-300 h-full">
            <ResultCard data={result.altar} icon={<Home className="w-6 h-6" />} />
        </div>
        <div className="hover:scale-[1.02] transition-transform duration-300 h-full">
            <ResultCard data={result.toilet} icon={<Droplets className="w-6 h-6" />} />
        </div>
        
        {/* Color Card Special */}
        <div className="md:col-span-2 lg:col-span-2 bg-card border border-borderSoft rounded-xl p-5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] flex flex-col hover:scale-[1.01]">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-main text-primary shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-textMain">Màu Sắc Bản Mệnh ({result.colors.element})</h3>
           </div>
           
           <div className="grid md:grid-cols-2 gap-6 h-full">
             <div>
                <p className="text-sm text-textSec mb-2 font-medium uppercase">Màu Tương Sinh (Nên dùng)</p>
                <div className="flex flex-wrap gap-2">
                  {result.colors.mainColors.map(c => (
                    <span key={c} className="px-3 py-1 bg-green-900/40 text-green-400 border border-green-900/50 rounded-full text-sm shadow-[0_0_5px_rgba(34,197,94,0.1)]">
                      {c}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-textSec mt-2">Dùng cho sơn tường, nội thất chính, rèm cửa.</p>
             </div>
             <div>
                <p className="text-sm text-textSec mb-2 font-medium uppercase">Màu Tương Khắc (Hạn chế)</p>
                <div className="flex flex-wrap gap-2">
                  {result.colors.avoidColors.map(c => (
                    <span key={c} className="px-3 py-1 bg-red-900/20 text-red-400 border border-red-900/30 rounded-full text-sm">
                      {c}
                    </span>
                  ))}
                </div>
                 <p className="text-xs text-textSec mt-2">Hạn chế sử dụng mảng lớn để tránh xung khắc năng lượng.</p>
             </div>
           </div>
        </div>
      </div>

      {/* Extra Info / Disclaimer inline */}
      <div className="bg-blue-900/10 border border-blue-900/30 rounded-lg p-4 flex gap-3 items-start shadow-[0_0_15px_rgba(59,130,246,0.1)]">
        <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-200/80">
          Kết quả dựa trên trường phái Bát Trạch Minh Cảnh. Trong thực tế xây dựng, cần kết hợp thêm yếu tố địa hình, Loan đầu và bố cục công năng thực tế của kiến trúc sư.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4 justify-center pt-8">
         <button 
           onClick={onReset}
           className="px-8 py-3 bg-card border border-borderSoft text-textMain hover:border-primary hover:text-primary rounded-lg font-medium transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(34,197,94,0.2)]"
         >
           <RefreshCw className="w-4 h-4" />
           Phân tích người khác
         </button>
         
         <a 
            href="http://zalo.me/0333357076" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-primary text-white hover:bg-green-500 rounded-lg font-bold shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all text-center"
         >
            Tư Vấn Thiết Kế Từ Sdarchi
         </a>
      </div>
    </div>
  );
};

export default ResultView;