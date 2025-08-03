import React from 'react';
import { useAppContext } from '@/app/AppContext';

export const PostRoadmap: React.FC = () => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <section className={`w-full py-20 ${isDark ? 'bg-transparent' : 'bg-transparent'}`}>
      <div className="max-w-4xl mx-auto text-center px-4">
        <div className="relative">
          <div className={`absolute inset-0 blur-3xl rounded-full ${isDark ? 'bg-gradient-to-r from-emerald-500/10 to-sky-500/10' : 'bg-gradient-to-r from-emerald-400/20 to-sky-400/20'}`}></div>
          
          <div className={`relative backdrop-blur-xl rounded-2xl p-8 border ${isDark ? 'bg-gray-800/60 border-gray-700/30' : 'bg-white/60 border-white/20'}`}>
            <h3 className={`text-2xl md:text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Готов к следующему этапу?
            </h3>
            <p className={`mb-6 max-w-lg mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Путь только начинается. Всегда открыт к новым вызовам, 
              интересным проектам и крутым командам.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-sky-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                Предложить проект
              </button>
              
              <button className={`px-6 py-3 font-semibold rounded-xl transition-all duration-200 ${
                isDark 
                  ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}>
                Скачать PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
  