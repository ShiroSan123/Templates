// src/components/ProfilePage/profile/tabs/EditModal.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { X } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  data: any;
  type: 'experience' | 'education' | 'contact';
}

export const EditModal: React.FC<EditModalProps> = ({ isOpen, onClose, onSave, data, type }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [formData, setFormData] = useState(data);

  // Обновляем formData когда data меняется
  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Определяем, редактируем или добавляем
    const isEditing = data && data.id;
    const dataToSave = isEditing 
      ? { ...formData } 
      : { ...formData, id: type === 'contact' ? Date.now().toString() : Date.now() };
    
    onSave(dataToSave);
    onClose();
  };

  const inputClass = `w-full px-3 py-2 rounded-lg border ${
    isDark 
      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
  } focus:outline-none focus:ring-2 focus:ring-blue-500`;

  const renderDateRangePicker = () => {
    const [startDate, endDate] = formData.period ? formData.period.split(' - ') : ['', ''];
    
    return (
      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <DatePicker
            selected={startDate ? new Date(startDate) : null}
            onChange={(date) => {
              const newStart = date ? date.toISOString().split('T')[0] : '';
              const newPeriod = endDate ? `${newStart} - ${endDate}` : newStart;
              setFormData({...formData, period: newPeriod});
            }}
            placeholderText="Начало"
            className={inputClass}
            dateFormat="yyyy-MM-dd"
          />
          <DatePicker
            selected={endDate ? new Date(endDate) : null}
            onChange={(date) => {
              const newEnd = date ? date.toISOString().split('T')[0] : '';
              const newPeriod = startDate ? `${startDate} - ${newEnd}` : newEnd;
              setFormData({...formData, period: newPeriod});
            }}
            placeholderText="Конец"
            className={inputClass}
            dateFormat="yyyy-MM-dd"
          />
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-md rounded-2xl p-6 ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-200/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-xl font-bold mb-4">
              {data && data.id ? 'Редактировать' : 'Добавить'} {type === 'experience' ? 'опыт' : type === 'education' ? 'образование' : 'контакт'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {type === 'experience' && (
                <>
                  <input
                    type="text"
                    placeholder="Должность"
                    value={formData.position || ''}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className={inputClass}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Компания"
                    value={formData.company || ''}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className={inputClass}
                    required
                  />
                  {renderDateRangePicker()}
                  <textarea
                    placeholder="Описание"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className={`${inputClass} min-h-[80px] resize-none`}
                    rows={3}
                  />
                </>
              )}
              
              {type === 'education' && (
                <>
                  <input
                    type="text"
                    placeholder="Степень"
                    value={formData.degree || ''}
                    onChange={(e) => setFormData({...formData, degree: e.target.value})}
                    className={inputClass}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Учебное заведение"
                    value={formData.institution || ''}
                    onChange={(e) => setFormData({...formData, institution: e.target.value})}
                    className={inputClass}
                    required
                  />
                  {renderDateRangePicker()}
                </>
              )}
              
              {type === 'contact' && (
                <>
                  <select
                    value={formData.type || 'email'}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className={`${inputClass} appearance-none cursor-pointer`}
                  >
                    <option value="email">Email</option>
                    <option value="phone">Телефон</option>
                    <option value="telegram">Telegram</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="github">GitHub</option>
                    <option value="website">Сайт</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Значение"
                    value={formData.value || ''}
                    onChange={(e) => setFormData({...formData, value: e.target.value})}
                    className={inputClass}
                    required
                  />
                </>
              )}
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isDark 
                      ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium hover:shadow-lg transition-shadow"
                >
                  {data && data.id ? 'Обновить' : 'Добавить'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};