// src/components/ProfilePage/components/HeroSection.tsx
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { useEditMode } from '../EditModeContext';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroSectionProps {
  member: TeamMember;
}

interface Bubble {
  angle: number;
  distance: number;
  width: number;
  height: number;
  speed: number;
  skill: string;
  baseX: number;
  baseY: number;
}

// Нейтральные иконки
const CheckIcon = () => (
  <svg className="w-4 h-4 text-gray-500 hover:text-green-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-4 h-4 text-gray-500 hover:text-red-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

// Модальное окно подтверждения
const ConfirmModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onSave: () => void;
}> = ({ isOpen, onClose, onConfirm, onSave }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      return () => document.removeEventListener('keydown', handleEsc);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative p-6 rounded-2xl shadow-2xl max-w-md w-full mx-4 ${
              isDark 
                ? 'bg-gray-800 border border-gray-700' 
                : 'bg-white border border-gray-200'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4">
                <svg className="h-6 w-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              
              <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Отменить изменения?
              </h3>
              
              <p className={`text-sm mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                У вас есть несохранённые изменения. Вы уверены, что хотите отменить?
              </p>
              
              <div className="flex gap-3 justify-center">
                <button
                  onClick={onClose}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isDark 
                      ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Продолжить редактирование
                </button>
                
                <button
                  onClick={onSave}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                >
                  Сохранить изменения
                </button>
                
                <button
                  onClick={onConfirm}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors ring-2 ring-red-500 ring-offset-2 ring-offset-transparent"
                  autoFocus
                >
                  Отменить изменения
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ member }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { settings } = useAppContext();
  const { isEditMode } = useEditMode();
  const [editedMember, setEditedMember] = useState<TeamMember | undefined>();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingCancelField, setPendingCancelField] = useState<string | null>(null);
  const isDark = settings.darkMode;

  // --- Редактирование ---
  const [editingField, setEditingField] = useState<string | null>(null);
  const [originalValues, setOriginalValues] = useState({
    name: editedMember?.name ?? member.name,
    profilePath: editedMember?.profilePath ?? member.profilePath,
    position: editedMember?.position ?? member.position,
  });
  const [tempValues, setTempValues] = useState({ ...originalValues });

  const hasChanges = useCallback((field: keyof typeof tempValues) => {
    return tempValues[field] !== originalValues[field];
  }, [tempValues, originalValues]);

  const handleSaveField = useCallback((field: keyof typeof tempValues) => {
    setEditedMember((prev: TeamMember | undefined) => ({
      ...(prev ?? member),
      [field]: tempValues[field],
    }));
    setOriginalValues(prev => ({ ...prev, [field]: tempValues[field] }));
    setEditingField(null);
    setShowConfirmModal(false);
    setPendingCancelField(null);
  }, [tempValues, member]);

const handleCancelEdit = useCallback(
  (field: keyof typeof tempValues) => {
    if (hasChanges(field)) {
      setPendingCancelField(field);
      setShowConfirmModal(true);
    } else {
      handleConfirmCancel();
    }
  },
  [hasChanges]
);

  const handleConfirmCancel = useCallback(() => {
    setTempValues(originalValues);
    setEditingField(null);
    setShowConfirmModal(false);
    setPendingCancelField(null);
  }, [originalValues]);

  const handleForceCancel = useCallback(() => {
    if (pendingCancelField) {
      handleConfirmCancel();
    }
  }, [pendingCancelField, handleConfirmCancel]);

  const handleForceSave = useCallback(() => {
    if (pendingCancelField) {
      handleSaveField(pendingCancelField as keyof typeof tempValues);
    }
  }, [pendingCancelField, handleSaveField]);

  const handleFieldChange = (k: keyof typeof tempValues, v: string) =>
    setTempValues(p => ({ ...p, [k]: v }));

const handleKeyDown = useCallback(
  (e: React.KeyboardEvent, field: keyof typeof tempValues) => {
    if (e.key === 'Enter') {
      handleSaveField(field);
    } else if (e.key === 'Escape') {
      handleCancelEdit(field);
    }
  },
  [handleSaveField, handleCancelEdit]
);

  const startEditing = (field: keyof typeof tempValues) => {
    setEditingField(field);
    const currentValue = editedMember?.[field] ?? member[field];
    setOriginalValues(prev => ({ ...prev, [field]: currentValue }));
    setTempValues(prev => ({ ...prev, [field]: currentValue }));
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (editingField && !e.composedPath().some(el => 
        (el as HTMLElement).classList?.contains('edit-field-container')
      )) {
        handleCancelEdit(editingField as keyof typeof tempValues);
      }
    };

    if (editingField) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [editingField, handleCancelEdit]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () =>
        setEditedMember(p => ({ ...(p ?? member), image: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  // --- Редактируемое поле ---
  const renderEditableField = (
    field: keyof typeof tempValues,
    value: string,
    className: string,
    tag: 'h1' | 'p' = 'h1'
  ) => {
    const isEditing = editingField === field;
    const displayValue = editedMember?.[field] ?? member[field];

    return (
      <div className="relative inline-flex items-center">
        {isEditing ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="edit-field-container flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 border border-gray-300/30"
          >
            <input
              ref={inputRef}
              type="text"
              value={tempValues[field]}
              onChange={e => handleFieldChange(field, e.target.value)}
              onKeyDown={e => handleKeyDown(e, field)}
              className={`bg-transparent border-none outline-none text-inherit min-w-[120px] ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-600'}`}
              autoFocus
            />
            <div className="flex items-center gap-1">
              <button 
                onClick={() => handleSaveField(field)} 
                className="p-1 rounded hover:bg-gray-200/20 transition-colors"
                title="Сохранить"
              >
                <CheckIcon />
              </button>
              <button 
                onClick={() => handleCancelEdit(field)} 
                className="p-1 rounded hover:bg-gray-200/20 transition-colors"
                title="Отмена"
              >
                <CloseIcon />
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="flex items-center gap-2">
            {React.createElement(tag, { className: `${className} transition-all duration-200` }, displayValue)}
            {isEditMode && (
              <button
                onClick={() => startEditing(field)}
                className="opacity-100 transition-opacity p-1.5 rounded-full bg-gray-200/20 hover:bg-blue-500/20 backdrop-blur-sm"
                aria-label="Редактировать"
              >
                <EditIcon />
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  // --- Canvas bubbles (без изменений) ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const cssWidth = Math.min(window.innerWidth, 1200);
    const cssHeight = 500;
    canvas.width = cssWidth * dpr;
    canvas.height = cssHeight * dpr;
    canvas.style.width = cssWidth + 'px';
    canvas.style.height = cssHeight + 'px';
    ctx.scale(dpr, dpr);

    const centerX = cssWidth / 2;
    const centerY = cssHeight / 2;

    const bubbles: Bubble[] = (editedMember?.skills ?? member.skills).map(
      (skill, idx) => ({
        angle: (idx / member.skills.length) * Math.PI * 2,
        distance: 160 + idx * 30,
        width: 140,
        height: 56,
        speed: 0.0008 + Math.random() * 0.0004,
        skill: skill.name,
        baseX: 0,
        baseY: 0,
      })
    );

    const fitText = (
      text: string,
      maxWidth: number,
      maxHeight: number
    ): { lines: string[]; fontSize: number } => {
      let size = 14;
      const words = text.split(' ');
      let lines: string[] = [];
      let current = '';
      ctx.font = `bold ${size}px sans-serif`;
      for (const word of words) {
        const test = current + (current ? ' ' : '') + word;
        if (ctx.measureText(test).width <= maxWidth) current = test;
        else {
          if (current) lines.push(current);
          current = word;
        }
      }
      if (current) lines.push(current);
      const totalHeight = lines.length * (size + 2);
      if (totalHeight <= maxHeight) return { lines, fontSize: size };
      size -= 0.5;
      return { lines: [], fontSize: size };
    };

    const animate = () => {
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      const bg = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 300);
      bg.addColorStop(0, isDark ? 'rgba(59,130,246,0.1)' : 'rgba(59,130,246,0.05)');
      bg.addColorStop(1, 'rgba(59,130,246,0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      bubbles.forEach(b => {
        b.angle += b.speed;
        const idealX = centerX + Math.cos(b.angle) * b.distance;
        const idealY = centerY + Math.sin(b.angle) * b.distance;
        b.baseX += (idealX - b.baseX) * 0.05;
        b.baseY += (idealY - b.baseY) * 0.05;
        const x = Math.max(b.width / 2 + 10, Math.min(cssWidth - b.width / 2 - 10, b.baseX));
        const y = Math.max(b.height / 2 + 10, Math.min(cssHeight - b.height / 2 - 10, b.baseY));

        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.15)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;

        const r = 12;
        ctx.beginPath();
        ctx.roundRect(x - b.width / 2, y - b.height / 2, b.width, b.height, r);
        const grad = ctx.createLinearGradient(x - b.width / 2, y - b.height / 2, x + b.width / 2, y + b.height / 2);
        grad.addColorStop(0, isDark ? '#1e40af' : '#3b82f6');
        grad.addColorStop(1, isDark ? '#1e3a8a' : '#1d4ed8');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        const { lines, fontSize } = fitText(b.skill, b.width - 16, b.height - 16);
        const lineHeight = fontSize + 2;
        const startY = y - ((lines.length - 1) * lineHeight) / 2;
        ctx.font = `bold ${fontSize}px sans-serif`;
        lines.forEach((line, i) => ctx.fillText(line, x, startY + i * lineHeight));
      });

      requestAnimationFrame(animate);
    };

    animate();

    const onResize = () => {
      const w = Math.min(window.innerWidth, 1200);
      canvas.width = w * dpr;
      canvas.height = cssHeight * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = cssHeight + 'px';
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isDark, editedMember?.skills, member.skills]);

  return (
    <>
      <section className="relative py-32 px-4 overflow-hidden border-0">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 mx-auto pointer-events-none"
          style={{ height: '500px', maxWidth: '1200px' }}
        />

        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="relative group">
            <div className={`w-48 h-48 rounded-full overflow-hidden border-4 ${isDark ? 'border-blue-400' : 'border-blue-500'} shadow-xl`}>
              <img
                src={editedMember?.image ?? member.image}
                alt={editedMember?.name ?? member.name}
                className="w-full h-full object-cover"
              />
            </div>

            {isEditMode && (
              <>
                <button
                  onClick={() => (canvasRef.current?.nextElementSibling as HTMLInputElement)?.click()}
                  className="absolute inset-0 backdrop-blur-sm bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  📷
                </button>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </>
            )}
          </div>

          <div className="mt-8 text-center space-y-2">
            <div>
              {renderEditableField('name', member.name, `text-4xl font-bold ${isDark ? 'text-gray-100' : 'text-gray-800'}`)}
            </div>
            <div>
              {renderEditableField('profilePath', `@${member.profilePath}`, `text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`)}
            </div>
            <div>
              {renderEditableField('position', member.position, `text-lg ${isDark ? 'text-gray-500' : 'text-gray-500'}`)}
            </div>
          </div>
        </div>
      </section>

      <ConfirmModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleForceCancel}
        onSave={handleForceSave}
      />
    </>
  );
};