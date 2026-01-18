import React, { useState } from 'react';
import { UserInput, Gender, Direction } from '../types';
import { DAYS, MONTHS, YEARS, DIRECTIONS } from '../constants';
import { Compass, Calendar, ArrowRight } from 'lucide-react';

interface Props {
  onSubmit: (data: UserInput) => void;
}

const InputForm: React.FC<Props> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<UserInput>({
    day: '1',
    month: '1',
    year: '1990',
    gender: Gender.MALE,
    houseDirection: Direction.SOUTH,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-card/80 backdrop-blur-sm border border-borderSoft rounded-2xl p-6 md:p-8 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative overflow-hidden group">
      {/* Decorative neon border line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30 group-hover:opacity-70 transition-opacity duration-500"></div>
      
      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        
        {/* Date of Birth */}
        <div>
          <label className="block text-textSec text-sm font-medium mb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Ngày tháng năm sinh (Dương lịch)
          </label>
          <div className="grid grid-cols-3 gap-3">
            <div className="relative">
              <select
                className="w-full bg-main/50 border border-borderSoft rounded-lg py-3 px-3 text-textMain appearance-none focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all cursor-pointer"
                value={formData.day}
                onChange={(e) => setFormData({ ...formData, day: e.target.value })}
              >
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="relative">
              <select
                className="w-full bg-main/50 border border-borderSoft rounded-lg py-3 px-3 text-textMain appearance-none focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all cursor-pointer"
                value={formData.month}
                onChange={(e) => setFormData({ ...formData, month: e.target.value })}
              >
                {MONTHS.map(m => <option key={m} value={m}>Tháng {m}</option>)}
              </select>
            </div>
            <div className="relative">
              <select
                className="w-full bg-main/50 border border-borderSoft rounded-lg py-3 px-3 text-textMain appearance-none focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all cursor-pointer"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              >
                {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Gender */}
        <div>
          <label className="block text-textSec text-sm font-medium mb-2">Giới tính</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className={`py-3 rounded-lg border font-medium transition-all duration-300 ${
                formData.gender === Gender.MALE
                  ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(34,197,94,0.2)]'
                  : 'bg-main/50 border-borderSoft text-textSec hover:border-textSec hover:bg-main'
              }`}
              onClick={() => setFormData({ ...formData, gender: Gender.MALE })}
            >
              Nam
            </button>
            <button
              type="button"
              className={`py-3 rounded-lg border font-medium transition-all duration-300 ${
                formData.gender === Gender.FEMALE
                  ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(34,197,94,0.2)]'
                  : 'bg-main/50 border-borderSoft text-textSec hover:border-textSec hover:bg-main'
              }`}
              onClick={() => setFormData({ ...formData, gender: Gender.FEMALE })}
            >
              Nữ
            </button>
          </div>
        </div>

        {/* House Direction */}
        <div>
          <label className="block text-textSec text-sm font-medium mb-2">Hướng nhà hiện tại</label>
          <div className="relative">
            <Compass className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <select
              className="w-full bg-main/50 border border-borderSoft rounded-lg py-3 pl-10 pr-10 text-textMain appearance-none focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all cursor-pointer"
              value={formData.houseDirection}
              onChange={(e) => setFormData({ ...formData, houseDirection: e.target.value as Direction })}
            >
              {DIRECTIONS.map(dir => <option key={dir} value={dir}>{dir}</option>)}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-textSec">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-primary hover:bg-green-500 text-white font-bold py-4 rounded-lg shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all duration-300 flex items-center justify-center gap-2 mt-4 group relative overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Phân Tích Phong Thủy Ngay
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </button>

      </form>
    </div>
  );
};

export default InputForm;