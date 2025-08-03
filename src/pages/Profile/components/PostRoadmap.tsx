import React from 'react';

export const PostRoadmap: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-100 via-white to-slate-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto text-center px-4">
        <div className="relative">
          <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-emerald-400/20 to-sky-400/20 dark:from-emerald-500/10 dark:to-sky-500/10 rounded-full"></div>
          
          <div className="relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-8 border border-white/20 dark:border-gray-700/30">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Готов к следующему этапу?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-lg mx-auto">
              Путь только начинается. Всегда открыт к новым вызовам, 
              интересным проектам и крутым командам.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-sky-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                Предложить проект
              </button>
              
              <button className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200">
                Скачать PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};