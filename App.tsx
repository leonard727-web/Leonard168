
import React, { useState } from 'react';

const App: React.FC = () => {
  const [milValue, setMilValue] = useState<string>('');
  const [mmValue, setMmValue] = useState<string>('');
  const [isExited, setIsExited] = useState<boolean>(false);

  const MIL_TO_MM = 0.0254;
  const MM_TO_MIL = 39.37;

  const handleMilToMm = () => {
    const val = parseFloat(milValue);
    if (!isNaN(val)) {
      setMmValue((val * MIL_TO_MM).toFixed(4));
    }
  };

  const handleMmToMil = () => {
    const val = parseFloat(mmValue);
    if (!isNaN(val)) {
      setMilValue((val * MM_TO_MIL).toFixed(4));
    }
  };

  const handleClear = () => {
    setMilValue('');
    setMmValue('');
  };

  const handleExit = () => {
    if (window.confirm('確定要結束程式嗎？')) {
      setIsExited(true);
    }
  };

  if (isExited) {
    return (
      <div className="mica-effect rounded-2xl p-10 shadow-2xl text-center max-w-sm animate-in fade-in zoom-in duration-300">
        <h1 className="text-2xl font-semibold text-slate-800 mb-6">程式已結束</h1>
        <button 
          onClick={() => setIsExited(false)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg transition-all shadow-md active:scale-95 font-medium"
        >
          重新啟動
        </button>
      </div>
    );
  }

  return (
    <div className="w-[420px] mica-effect rounded-xl shadow-2xl overflow-hidden border border-white/40 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/30 border-b border-black/5">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 flex items-center justify-center">
             <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-blue-600" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4H10V10H4V4Z" fill="currentColor" fillOpacity="0.8"/>
                <path d="M14 4H20V10H14V4Z" fill="currentColor" fillOpacity="0.8"/>
                <path d="M4 14H10V20H4V14Z" fill="currentColor" fillOpacity="0.8"/>
                <path d="M14 14H20V20H14V14Z" fill="currentColor" fillOpacity="0.8"/>
             </svg>
          </div>
          <span className="text-xs font-medium text-slate-700 tracking-wide uppercase">mil ↔ mm 轉換器</span>
        </div>
        <div className="flex gap-1">
          <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-black/5 transition-colors">
            <svg width="12" height="1" viewBox="0 0 12 1" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="12" height="1" fill="currentColor"/></svg>
          </button>
          <button onClick={handleExit} className="w-8 h-8 flex items-center justify-center rounded hover:bg-red-500 hover:text-white transition-colors">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.2"/></svg>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">CCU MMLC LAB</h2>
          <p className="text-xs text-slate-500 font-medium">精密長度單位轉換工具</p>
        </div>

        {/* Input Fields */}
        <div className="space-y-6 mb-8">
          <div className="relative">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5 ml-1">輸入 mil</label>
            <input
              type="number"
              value={milValue}
              onChange={(e) => setMilValue(e.target.value)}
              placeholder="0.0000"
              className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-lg font-medium text-slate-800 placeholder:text-slate-300"
            />
          </div>
          <div className="relative">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5 ml-1">輸入 mm</label>
            <input
              type="number"
              value={mmValue}
              onChange={(e) => setMmValue(e.target.value)}
              placeholder="0.0000"
              className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-lg font-medium text-slate-800 placeholder:text-slate-300"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleMilToMm}
            className="flex flex-col items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl shadow-sm transition-all active:scale-[0.97] group"
          >
            <span className="font-bold">mil → mm</span>
            <span className="text-[10px] opacity-70 group-hover:opacity-100 transition-opacity">轉換為公制</span>
          </button>
          
          <button
            onClick={handleMmToMil}
            className="flex flex-col items-center justify-center gap-1 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 p-4 rounded-xl shadow-sm transition-all active:scale-[0.97] group"
          >
            <span className="font-bold">mm → mil</span>
            <span className="text-[10px] text-slate-400 group-hover:text-slate-500 transition-colors">轉換為英制</span>
          </button>

          <button
            onClick={handleClear}
            className="flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 py-3 rounded-xl transition-all font-medium active:scale-[0.97]"
          >
            重設
          </button>

          <button
            onClick={handleExit}
            className="flex items-center justify-center bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 py-3 rounded-xl transition-all font-medium active:scale-[0.97]"
          >
            結束
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="px-8 py-4 bg-black/5 flex justify-between items-center text-[10px] font-bold text-slate-400 tracking-wider">
        <span className="uppercase">1 mil = 0.0254 mm</span>
        <span className="uppercase">Ready</span>
      </div>
    </div>
  );
};

export default App;
