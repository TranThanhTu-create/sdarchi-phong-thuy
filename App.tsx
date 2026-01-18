import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ResultView from './components/ResultView';
import { UserInput, AnalysisResult } from './types';
import { analyzeFengShui } from './services/fengShuiLogic';
import { Box, Sparkles, Users } from 'lucide-react';

const App: React.FC = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [inputData, setInputData] = useState<UserInput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = (data: UserInput) => {
    setLoading(true);
    // Simulate slight calculation delay for UX
    setTimeout(() => {
      const analysis = analyzeFengShui(data);
      setInputData(data);
      setResult(analysis);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  const handleReset = () => {
    setResult(null);
    setInputData(null);
  };

  return (
    <div className="min-h-screen bg-main flex flex-col font-sans relative overflow-x-hidden">
      
      {/* Ambient Neon Background Glows */}
      <div className="fixed top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* Navbar */}
      <header className="border-b border-borderSoft bg-main/80 backdrop-blur-md sticky top-0 z-50 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2 group cursor-default">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(34,197,94,0.5)] group-hover:shadow-[0_0_25px_rgba(34,197,94,0.8)] transition-shadow duration-300">
               S
             </div>
             <span className="text-xl font-bold text-textMain tracking-tight">Sdarchi <span className="text-primary font-light drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">Phong Thủy</span></span>
          </div>
          
          <a 
            href="https://zalo.me/g/exlpxk125"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs md:text-sm font-bold text-white px-4 py-2 bg-blue-600/90 hover:bg-blue-600 rounded-full border border-blue-400/30 transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:-translate-y-0.5"
          >
            <Users className="w-4 h-4" />
            Tham gia nhóm Zalo
          </a>
        </div>
      </header>

      <main className="flex-grow px-4 py-12 md:py-16 relative z-10">
        {!result ? (
          /* Hero & Form Section */
          <div className="max-w-4xl mx-auto space-y-12">
            
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-900/30 text-accent rounded-full text-sm font-medium border border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.2)] animate-pulse">
                <Sparkles className="w-4 h-4" />
                <span>AI Phân Tích Bát Trạch 2026 (Bính Ngọ)</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-textMain leading-tight drop-shadow-[0_0_25px_rgba(34,197,94,0.15)]">
                Phong Thủy Cá Nhân Hóa <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">
                  Cho Ngôi Nhà Của Bạn
                </span>
              </h1>
              <p className="text-lg text-textSec max-w-2xl mx-auto leading-relaxed">
                Chỉ cần ngày sinh và hướng nhà, Sdarchi Phong Thủy sẽ giúp bạn định hướng bếp, cửa, bàn thờ và màu sắc phù hợp nhất để đón tài lộc năm 2026.
              </p>
            </div>

            {loading ? (
               <div className="w-full max-w-lg mx-auto bg-card border border-borderSoft rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-[0_0_30px_rgba(34,197,94,0.1)]">
                 <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6 shadow-[0_0_20px_rgba(34,197,94,0.4)]"></div>
                 <h3 className="text-xl font-semibold text-textMain animate-pulse">Đang Phân Tích Dữ Liệu...</h3>
                 <p className="text-textSec mt-2">Hệ thống đang tính toán Quái số và phương vị.</p>
               </div>
            ) : (
               <InputForm onSubmit={handleAnalyze} />
            )}
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-borderSoft/30">
               <div className="flex flex-col items-center text-center space-y-2 p-4 hover:bg-card/30 rounded-xl transition-colors">
                 <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary mb-2 border border-borderSoft shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                    <Box className="w-6 h-6" />
                 </div>
                 <h4 className="font-semibold text-textMain">Khoa Học & Chính Xác</h4>
                 <p className="text-sm text-textSec">Dựa trên nguyên lý Bát Trạch Minh Cảnh chính thống.</p>
               </div>
               <div className="flex flex-col items-center text-center space-y-2 p-4 hover:bg-card/30 rounded-xl transition-colors">
                 <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary mb-2 border border-borderSoft shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                    <Sparkles className="w-6 h-6" />
                 </div>
                 <h4 className="font-semibold text-textMain">Cá Nhân Hóa 100%</h4>
                 <p className="text-sm text-textSec">Kết quả riêng biệt theo tuổi và hướng nhà của từng người.</p>
               </div>
               <div className="flex flex-col items-center text-center space-y-2 p-4 hover:bg-card/30 rounded-xl transition-colors">
                 <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary mb-2 border border-borderSoft shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                    <Box className="w-6 h-6" />
                 </div>
                 <h4 className="font-semibold text-textMain">Miễn Phí Trọn Đời</h4>
                 <p className="text-sm text-textSec">Quà tặng tri ân khách hàng từ đội ngũ kiến trúc sư Sdarchi.</p>
               </div>
            </div>

          </div>
        ) : (
          /* Result Section */
          <ResultView 
            result={result} 
            input={inputData!} 
            onReset={handleReset} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-borderSoft bg-card py-8 mt-auto relative z-10">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-4">
          <p className="text-textSec text-sm md:text-base max-w-3xl mx-auto">
            Kết quả phân tích mang tính chất tham khảo và định hướng dựa trên nguyên lý phong thủy cơ bản. 
            Để có giải pháp tối ưu, vui lòng liên hệ kiến trúc sư để được tư vấn chuyên sâu dựa trên mặt bằng thực tế.
          </p>
          <div className="pt-4 flex items-center justify-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
            <span className="text-xs text-textSec">Ứng dụng được phát triển bởi</span>
            <span className="font-bold text-textMain text-sm drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">Sdarchi Tech Team</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;