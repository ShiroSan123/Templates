// src/components/ProfilePage/profile/tabs/DetailedInfo.tsx
import React, { useState, useEffect, useRef } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { useEditMode } from '../../EditModeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Check, Edit3, Trash2, Mail, Phone, Globe, Linkedin, Github } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type ModalType = 'experience' | 'education' | 'contact';

interface DetailedInfoProps {
  member: TeamMember;
}

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

// Inline редактирование компонент
const InlineEditField: React.FC<{
  value: string;
  onSave: (value: string) => void;
  onCancel: () => void;
  className?: string;
  type?: 'text' | 'textarea';
  placeholder?: string;
}> = ({ value, onSave, onCancel, className, type = 'text', placeholder }) => {
  const [tempValue, setTempValue] = useState(value);
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSave = () => {
    onSave(tempValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && type === 'text') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  const inputClass = `bg-transparent border-none outline-none text-inherit w-full ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-600'}`;

  if (type === 'textarea') {
    return (
      <textarea
        ref={inputRef as any}
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className={`${inputClass} resize-none p-3 border-2 rounded-lg ${isDark ? 'border-blue-500/50 bg-gray-700/30' : 'border-blue-400 bg-white/50'} ${className}`}
        rows={3}
        placeholder={placeholder}
      />
    );
  }

  return (
    <input
      ref={inputRef}
      type="text"
      value={tempValue}
      onChange={(e) => setTempValue(e.target.value)}
      onKeyDown={handleKeyDown}
      className={`${inputClass} p-2 border-2 rounded-lg ${isDark ? 'border-blue-500/50 bg-gray-700/30' : 'border-blue-400 bg-white/50'} ${className}`}
      placeholder={placeholder}
    />
  );
};

// Опыт работы
const ExperienceCard: React.FC<{
  exp: TeamMember['experience'][0];
  index: number;
  onSave: (data: TeamMember['experience'][0]) => void;
  onDelete: () => void;
  isEditMode: boolean;
}> = ({ exp, index, onSave, onDelete, isEditMode }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState(exp);

  useEffect(() => {
    setTempData(exp);
  }, [exp]);

  const handleStartEdit = () => {
    setTempData(exp);
    setIsEditing(true);
  };

  const handleSave = () => {
    onSave(tempData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(exp);
    setIsEditing(false);
  };

  const handleFieldChange = (field: keyof TeamMember['experience'][0], value: string) => {
    setTempData(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isEditing && !e.composedPath().some(el => 
        (el as HTMLElement).classList?.contains('edit-container')
      )) {
        handleCancel();
      }
    };

    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isEditing, handleCancel]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`relative overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 border ${
        isDark 
          ? 'bg-gray-800/50 border-gray-700 hover:border-gray-600' 
          : 'bg-white border-gray-100 hover:border-gray-200'
      } hover:shadow-xl`}
    >
      <div className="absolute top-4 right-4 flex gap-2">
        {isEditMode && (
          <>
            <button
              onClick={isEditing ? handleCancel : handleStartEdit}
              className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/30 transition-colors"
            >
              {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            </button>
            <button
              onClick={onDelete}
              className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/30 transition-colors"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          </>
        )}
      </div>
      
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
      
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="edit-container">
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Должность</label>
                  <InlineEditField
                    value={tempData.position}
                    onSave={(value) => handleFieldChange('position', value)}
                    onCancel={handleCancel}
                    placeholder="Должность"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Компания</label>
                  <InlineEditField
                    value={tempData.company}
                    onSave={(value) => handleFieldChange('company', value)}
                    onCancel={handleCancel}
                    placeholder="Компания"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Период</label>
                  <InlineEditField
                    value={tempData.period}
                    onSave={(value) => handleFieldChange('period', value)}
                    onCancel={handleCancel}
                    placeholder="Период"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Описание</label>
                  <InlineEditField
                    value={tempData.description}
                    onSave={(value) => handleFieldChange('description', value)}
                    onCancel={handleCancel}
                    type="textarea"
                    placeholder="Описание"
                  />
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    Сохранить
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
                  >
                    Отмена
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{exp.position}</h4>
                <p className={`text-sm font-medium mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{exp.company}</p>
                <p className={`text-xs mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{exp.period}</p>
                <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{exp.description}</p>
              </>
            )}
          </div>
        </div>
        
        <div className="ml-4 flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
            {index + 1}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Образование
const EducationCard: React.FC<{
  edu: TeamMember['education'][0];
  onSave: (data: TeamMember['education'][0]) => void;
  onDelete: () => void;
  isEditMode: boolean;
}> = ({ edu, onSave, onDelete, isEditMode }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState(edu);

  useEffect(() => {
    setTempData(edu);
  }, [edu]);

  const handleStartEdit = () => {
    setTempData(edu);
    setIsEditing(true);
  };

  const handleSave = () => {
    onSave(tempData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(edu);
    setIsEditing(false);
  };

  const handleFieldChange = (field: keyof TeamMember['education'][0], value: string) => {
    setTempData(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isEditing && !e.composedPath().some(el => 
        (el as HTMLElement).classList?.contains('edit-container')
      )) {
        handleCancel();
      }
    };

    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isEditing, handleCancel]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`relative rounded-2xl p-6 shadow-lg transition-all duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50' 
          : 'bg-gradient-to-br from-gray-50 to-gray-100'
      }`}
    >
      <div className="absolute top-4 right-4 flex gap-2">
        {isEditMode && (
          <>
            <button
              onClick={isEditing ? handleCancel : handleStartEdit}
              className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/30 transition-colors"
            >
              {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            </button>
            <button
              onClick={onDelete}
              className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/30 transition-colors"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          </>
        )}
      </div>
      
      <div className="flex items-center">
        <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl flex items-center justify-center mr-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <div className="edit-container">
          {isEditing ? (
            <div className="space-y-3">
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Степень</label>
                <InlineEditField
                  value={tempData.degree}
                  onSave={(value) => handleFieldChange('degree', value)}
                  onCancel={handleCancel}
                  placeholder="Степень"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Учебное заведение</label>
                <InlineEditField
                  value={tempData.institution}
                  onSave={(value) => handleFieldChange('institution', value)}
                  onCancel={handleCancel}
                  placeholder="Учебное заведение"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Период</label>
                <InlineEditField
                  value={tempData.period}
                  onSave={(value) => handleFieldChange('period', value)}
                  onCancel={handleCancel}
                  placeholder="Период"
                />
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                >
                  Сохранить
                </button>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
                >
                  Отмена
                </button>
              </div>
            </div>
          ) : (
            <>
              <h4 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{edu.degree}</h4>
              <p className={`font-medium mt-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{edu.institution}</p>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{edu.period}</p>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Контакты
const ContactCard: React.FC<{
  contact: any;
  isEditMode: boolean;
  onSave: (data: any) => void;
  onDelete: (id: string) => void;
}> = ({ contact, isEditMode, onSave, onDelete }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState(contact);

  const handleSave = () => {
    onSave(tempData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(contact);
    setIsEditing(false);
  };

  const iconMap = {
    email: Mail,
    phone: Phone,
    telegram: Globe,
    linkedin: Linkedin,
    github: Github,
    website: Globe,
  };

  const Icon = iconMap[contact.type as keyof typeof iconMap] || Globe;

  const colorMap = {
    email: 'from-red-400 to-pink-500',
    phone: 'from-green-400 to-emerald-500',
    telegram: 'from-blue-400 to-cyan-500',
    linkedin: 'from-blue-500 to-indigo-600',
    github: 'from-gray-700 to-gray-900',
    website: 'from-purple-500 to-pink-500',
  };

  if (isEditing) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className={`p-4 rounded-xl shadow-lg ${
          isDark ? 'bg-gray-800' : 'bg-white'
        }`}
      >
        <div className="space-y-3">
          <select
            value={tempData.type}
            onChange={(e) => setTempData({ ...tempData, type: e.target.value })}
            className={`w-full px-3 py-2 rounded-lg border ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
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
            value={tempData.value}
            onChange={(e) => setTempData({ ...tempData, value: e.target.value })}
            className={`w-full px-3 py-2 rounded-lg border ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
            placeholder="Значение"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-3 py-1 bg-green-500 text-white rounded text-sm"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={handleCancel}
              className="px-3 py-1 bg-gray-500 text-white rounded text-sm"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative"
    >
      {isEditMode && (
        <div className="absolute -top-2 -right-2 flex gap-1 z-10">
          <button
            onClick={() => setIsEditing(true)}
            className="p-1.5 rounded-full bg-blue-500/20 hover:bg-blue-500/30 transition-colors"
          >
            <Edit3 className="w-3 h-3 text-blue-400" />
          </button>
          <button
            onClick={() => onDelete(contact.id)}
            className="p-1.5 rounded-full bg-red-500/20 hover:bg-red-500/30 transition-colors"
          >
            <Trash2 className="w-3 h-3 text-red-400" />
          </button>
        </div>
      )}
      
      <a
        href={contact.value}
        className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md hover:shadow-xl"
      >
        <div className={`p-2 rounded-lg bg-gradient-to-r ${colorMap[contact.type as keyof typeof colorMap] || colorMap.website}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {contact.type}
          </p>
          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {contact.value}
          </p>
        </div>
      </a>
    </motion.div>
  );
};

// Секция
const Section: React.FC<{
  title: string; 
  children: React.ReactNode; 
  onAdd?: () => void; 
  isEditMode: boolean;
}> = ({ title, children, onAdd, isEditMode }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section 
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="relative">
          <motion.h3 
            className={`text-3xl font-bold relative z-10 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            {title}
          </motion.h3>
          
          <motion.div
            className={`absolute -inset-x-4 -inset-y-2 rounded-xl blur-xl ${
              isDark 
                ? 'bg-blue-500/20' 
                : 'bg-blue-500/15'
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: isHovered ? [0, 0.5, 0.3] : 0,
              scale: isHovered ? [0.9, 1.02, 1] : 0.9
            }}
            transition={{ 
              duration: 1.5,
              repeat: isHovered ? Infinity : 0,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
            style={{ pointerEvents: 'none' }}
          />
        </div>
        
        {isEditMode && onAdd && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAdd}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-medium hover:shadow-lg transition-shadow"
          >
            <Plus className="w-4 h-4" />
            Добавить
          </motion.button>
        )}
      </div>
      {children}
    </section>
  );
};

// Модальное окно редактирования
const EditModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  data: any;
  type: 'experience' | 'education' | 'contact';
}> = ({ isOpen, onClose, onSave, data, type }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [formData, setFormData] = useState(data);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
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
              {data.id ? 'Редактировать' : 'Добавить'} {type === 'experience' ? 'опыт' : type === 'education' ? 'образование' : 'контакт'}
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
                  {data.id ? 'Обновить' : 'Добавить'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Основной компонент
export const DetailedInfo: React.FC<DetailedInfoProps> = ({ member }) => {
  const { settings } = useAppContext();
  const { isEditMode } = useEditMode();
  const isDark = settings.darkMode;
  
  const [editedMember, setEditedMember] = useState<TeamMember>(member);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>('contact');
  const [editingData, setEditingData] = useState<any>(null);

  const openModal = (type: 'experience' | 'education' | 'contact', data: any = null) => {
    setModalType(type);
    setEditingData(data);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingData(null);
  };

  const handleSave = (type: ModalType, data: any) => {
    if (data.id) {
      // Редактирование существующего
      setEditedMember(prev => {
        const updated = { ...prev };
        if (type === 'experience') {
          updated.experience = updated.experience.map(item => 
            item.id === data.id ? data : item
          );
        } else if (type === 'education') {
          updated.education = updated.education.map(item => 
            item.id === data.id ? data : item
          );
        } else if (type === 'contact') {
          updated.contact = (updated.contact || []).map(item => 
            item.id === data.id ? data : item
          );
        }
        return updated;
      });
    } else {
      // Добавление нового
      setEditedMember(prev => {
        const updated = { ...prev };
        if (type === 'experience') {
          updated.experience = [...updated.experience, { ...data, id: Date.now() }];
        } else if (type === 'education') {
          updated.education = [...updated.education, { ...data, id: Date.now() }];
        } else if (type === 'contact') {
          updated.contact = [...(updated.contact || []), { ...data, id: Date.now().toString() }];
        }
        return updated;
      });
    }
  };

  const handleDelete = (type: ModalType, id: string | number) => {
    setEditedMember(prev => {
      const updated = { ...prev };
      if (type === 'experience') {
        updated.experience = updated.experience.filter(item => item.id !== id);
      } else if (type === 'education') {
        updated.education = updated.education.filter(item => item.id !== id);
      } else if (type === 'contact') {
        updated.contact = (updated.contact || []).filter(item => item.id !== id);
      }
      return updated;
    });
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="space-y-16">
        <Section title="Опыт работы" onAdd={() => openModal('experience')} isEditMode={isEditMode}>
          <div className="space-y-6">
            <AnimatePresence>
              {editedMember.experience.map((exp, index) => (
                <ExperienceCard
                  key={exp.id || index}
                  exp={exp}
                  index={index}
                  onSave={(updatedExp) => handleSave('experience', updatedExp)}
                  onDelete={() => handleDelete('experience', exp.id)}
                  isEditMode={isEditMode}
                />
              ))}
            </AnimatePresence>
            {editedMember.experience.length === 0 && isEditMode && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => openModal('experience')}
                className="w-full py-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-blue-500 transition-colors"
              >
                <Plus className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-gray-500">Добавить опыт работы</p>
              </motion.button>
            )}
          </div>
        </Section>

        <Section title="Образование" onAdd={() => openModal('education')} isEditMode={isEditMode}>
          <div className="grid gap-6">
            <AnimatePresence>
              {editedMember.education.map((edu, index) => (
                <EducationCard
                  key={edu.id || index}
                  edu={edu}
                  onSave={(updatedEdu) => handleSave('education', updatedEdu)}
                  onDelete={() => handleDelete('education', edu.id)}
                  isEditMode={isEditMode}
                />
              ))}
            </AnimatePresence>
            {editedMember.education.length === 0 && isEditMode && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => openModal('education')}
                className="w-full py-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-blue-500 transition-colors"
              >
                <Plus className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-gray-500">Добавить образование</p>
              </motion.button>
            )}
          </div>
        </Section>

        <Section title="Контакты и ссылки" isEditMode={isEditMode}>
          <div className="flex flex-wrap gap-4">
            <AnimatePresence>
              {(editedMember.contact || []).map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  isEditMode={isEditMode}
                  onSave={(data) => handleSave('contact', data)}
                  onDelete={(id) => handleDelete('contact', id)}
                />
              ))}
            </AnimatePresence>
            {isEditMode && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => openModal('contact')}
                className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-blue-500 transition-colors"
              >
                <Plus className="w-5 h-5 text-gray-400" />
                <span className="text-gray-500">Добавить контакт</span>
              </motion.button>
            )}
          </div>
        </Section>
      </div>

      <EditModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSave={(data) => handleSave(modalType, data)}
        data={editingData || (modalType === 'contact' ? { type: 'email', value: '' } : {})}
        type={modalType}
      />

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl ${
          isDark 
            ? 'bg-blue-400/5' 
            : 'bg-blue-400/10'
        }`} />
        <div className={`absolute top-3/4 right-1/4 w-96 h-96 rounded-full blur-3xl ${
          isDark 
            ? 'bg-purple-400/5' 
            : 'bg-purple-400/10'
        }`} />
      </div>
    </div>
  );
};