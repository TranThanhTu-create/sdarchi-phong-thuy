import React from 'react';
import { Advice } from '../types';

interface Props {
  data: Advice;
  icon: React.ReactNode;
}

const ResultCard: React.FC<Props> = ({ data, icon }) => {
  return (
    <div className="bg-card border border-borderSoft rounded-xl p-5 hover:border-primary/50 transition-colors group h-full flex flex-col">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-lg bg-main text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          {icon}
        </div>
        <h3 className="font-semibold text-lg text-textMain">{data.title}</h3>
      </div>
      
      <div className="mb-2">
         <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mb-2 ${
           data.type === 'good' ? 'bg-green-500/20 text-green-400' :
           data.type === 'bad' ? 'bg-red-500/20 text-red-400' :
           'bg-blue-500/20 text-blue-400'
         }`}>
           {data.type === 'good' ? 'Rất Tốt' : data.type === 'bad' ? 'Cần Lưu Ý' : 'Lời Khuyên'}
         </span>
         <p className="text-accent font-medium text-base leading-relaxed">
           {data.recommendation}
         </p>
      </div>
      
      <p className="text-textSec text-sm mt-auto pt-3 border-t border-borderSoft">
        {data.details}
      </p>
    </div>
  );
};

export default ResultCard;