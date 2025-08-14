// src/components/ProfilePage/profile/tabs/Section.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { Plus } from 'lucide-react';

interface SectionProps {
  title: string; 
  children: React.ReactNode; 
  onAdd?: () => void; 
  isEditMode: boolean;
}

export const Section: React.FC<SectionProps> = ({ title, children, onAdd, isEditMode }) => {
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