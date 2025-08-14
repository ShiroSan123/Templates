// src/components/ProfilePage/profile/tabs/ContactCard.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { Edit3, Trash2, Mail, Phone, Globe, Linkedin, Github, Check, X } from 'lucide-react';

interface ContactCardProps {
  contact: any;
  isEditMode: boolean;
  onSave: (data: any) => void;
  onDelete: (id: string) => void;
}

export const ContactCard: React.FC<ContactCardProps> = ({ contact, isEditMode, onSave, onDelete }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState(contact);

  const handleSave = () => {
    onSave({ ...tempData, id: contact.id });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(contact);
    setIsEditing(false);
  };

  const handleFieldChange = (field: string, value: string) => {
    setTempData((prev: any) => ({ ...prev, [field]: value }));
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
            onChange={(e) => handleFieldChange('type', e.target.value)}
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
            onChange={(e) => handleFieldChange('value', e.target.value)}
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