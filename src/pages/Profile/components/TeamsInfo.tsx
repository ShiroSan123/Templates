// src/components/ProfilePage/profile/TeamsInfo.tsx
import React, { useState, useEffect } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { useEditMode } from '../EditModeContext';
import { Pencil, Check, X } from 'lucide-react';

interface TeamsInfoProps {
  member: TeamMember;
}

export const TeamsInfo: React.FC<TeamsInfoProps> = ({ member }) => {
  const { settings } = useAppContext();
  const { isEditMode, editedMember, setEditedMember } = useEditMode();
  const isDark = settings.darkMode;

  const displayMember = editedMember || member;

  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [aboutText, setAboutText] = useState(displayMember.description);

  // при выходе из режима редактирования всё прячем
  useEffect(() => {
    if (!isEditMode) {
      setIsEditingAbout(false);
      setAboutText(displayMember.description);
    }
  }, [isEditMode, displayMember.description]);

  const teams = [
    {
      name: 'Core Development Team',
      role: 'Lead Project Manager',
      status: 'Active',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Design System Team',
      role: 'Agile Coach',
      status: 'Active',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section className={`py-20 px-4 ${isDark ? 'bg-transparent' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-4xl font-bold text-center mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          <span
            className={`text-transparent bg-clip-text bg-gradient-to-r ${
              isDark ? 'from-blue-400 to-purple-400' : 'from-blue-600 to-purple-600'
            }`}
          >
            Команды и роли
          </span>
        </h2>

        {/* Верхние карточки */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {teams.map((team, idx) => (
            <div key={idx} className="relative group">
              <div
                className={`absolute inset-0 bg-gradient-to-r ${team.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500`}
              />
              <div
                className={`relative backdrop-blur-xl rounded-2xl p-8 border ${
                  isDark ? 'bg-gray-800/10 border-gray-700' : 'bg-white/10 border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {team.name}
                  </h3>
                  <span
                    className={`px-3 py-1.5 text-sm font-semibold rounded-full flex items-center gap-2
                      ${team.status === 'Active'
                        ? 'bg-green-500/90 text-white shadow-[0_0_12px_2px_rgba(34,197,94,0.6)]'
                        : 'bg-gray-500/20 text-gray-500'
                      }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${team.status === 'Active' ? 'bg-white' : 'bg-gray-400'}`} />
                    {team.status}
                  </span>
                </div>
                <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {team.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Нижние карточки */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Официальная информация */}
          <div className="relative group flex flex-col h-full">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${
                isDark
                  ? 'from-blue-500/20 to-purple-500/20'
                  : 'from-blue-500/20 to-purple-500/20'
              } rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500`}
            />
            <div
              className={`relative backdrop-blur-xl rounded-2xl p-8 border ${
                isDark
                  ? 'bg-gray-800/10 border-gray-700'
                  : 'bg-white/10 border-white/20'
              } flex-1 flex flex-col`}
            >
              <h3
                className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
              >
                <span className="mr-3">📋</span>Официальная информация
              </h3>
              <div className="space-y-4 flex-1">
                <div className="flex items-center">
                  <span className={`w-32 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Должность:
                  </span>
                  <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {displayMember.position}
                  </span>
                </div>
                {displayMember.socialLinks.email && (
                  <div className="flex items-center">
                    <span className={`w-32 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Email:
                    </span>
                    <a
                      href={displayMember.socialLinks.email}
                      className="text-blue-500 hover:text-blue-600 transition-colors"
                    >
                      {displayMember.socialLinks.email?.replace('mailto:', '')}
                    </a>
                  </div>
                )}
                {displayMember.socialLinks.phone && (
                  <div className="flex items-center">
                    <span className={`w-32 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Телефон:
                    </span>
                    <a
                      href={displayMember.socialLinks.phone}
                      className="text-blue-500 hover:text-blue-600 transition-colors"
                    >
                      {displayMember.socialLinks.phone?.replace('tel:', '')}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* =====  Обо мне  ===== */}
          <div className="relative group flex flex-col h-full">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${
                isDark
                  ? 'from-purple-500/20 to-pink-500/20'
                  : 'from-purple-500/20 to-pink-500/20'
              } rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500`}
            />
            <div
              className={`relative backdrop-blur-xl rounded-2xl border ${
                isDark ? 'bg-gray-800/10 border-gray-700' : 'bg-white/10 border-white/20'
              } flex-1 flex flex-col p-8`}
            >
              {/* нейтральный карандаш (виден в обеих темах) */}
              {isEditMode && !isEditingAbout && (
                <button
                  onClick={() => setIsEditingAbout(true)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-500/30 hover:bg-gray-600/40 dark:bg-gray-400/30 dark:hover:bg-gray-300/40 transition"
                  aria-label="Редактировать"
                >
                  <Pencil className="w-4 h-4 text-gray-800 dark:text-gray-200" />
                </button>
              )}

              <h3
                className={`text-2xl font-bold mb-4 ${
                  isDark ? 'text-white' : 'text-gray-900'
                } flex items-center`}
              >
                <span className="mr-3">👤</span>Обо мне
              </h3>

              {isEditingAbout ? (
                <>
                  <textarea
                    value={aboutText}
                    onChange={(e) => setAboutText(e.target.value)}
                    className={`flex-1 w-full resize-none bg-transparent outline-none ${
                      isDark ? 'text-gray-100 placeholder-gray-400' : 'text-gray-800 placeholder-gray-500'
                    }`}
                    placeholder="Расскажите о себе..."
                  />
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <button
                      onClick={() => {
                        setEditedMember?.({ ...displayMember, description: aboutText });
                        setIsEditingAbout(false);
                      }}
                      className="p-1.5 rounded-full bg-green-500/20 hover:bg-green-500/30 transition"
                      title="Сохранить"
                    >
                      <Check className="w-4 h-4 text-green-300" />
                    </button>
                    <button
                      onClick={() => {
                        setAboutText(displayMember.description);
                        setIsEditingAbout(false);
                      }}
                      className="p-1.5 rounded-full bg-red-500/20 hover:bg-red-500/30 transition"
                      title="Отмена"
                    >
                      <X className="w-4 h-4 text-red-300" />
                    </button>
                  </div>
                </>
              ) : (
                <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {displayMember.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};