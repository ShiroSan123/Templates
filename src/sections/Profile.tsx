import React, { useEffect, useState, useMemo, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TeamMember, teamMembers } from '../data/teamData';
import { useAppContext } from '@/app/AppContext';

const Profile: React.FC = () => {
  const { settings } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [profileData, setProfileData] = useState<TeamMember | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editedData, setEditedData] = useState<TeamMember | null>(null);

  const socialIcons = {
    telegram: settings.darkMode ? '/images/social/telegram-white.svg' : '/images/social/telegram.svg',
    phone: settings.darkMode ? '/images/social/phone-white.svg' : '/images/social/phone.svg',
    email: settings.darkMode ? '/images/social/email-white.svg' : '/images/social/email.svg',
    instagram: settings.darkMode ? '/images/social/instagram-white.svg' : '/images/social/instagram.svg',
    github: settings.darkMode ? '/images/social/github-white.svg' : '/images/social/github.svg',
  };

  const member = useMemo(() => {
    if (!id || !teamMembers.length) return null;
    return teamMembers.find((m) => m.profilePath === id) || null;
  }, [id]);

  useEffect(() => {
    setProfileData(member);
    setEditedData(member ? { ...member } : null);
  }, [member]);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setEditedData(prev => {
			if (!prev) return null;
			return { ...prev, [name]: value };
		});
	};

	const handleSocialLinkChange = (key: string, value: string) => {
		setEditedData(prev => {
			if (!prev) return null;
			return {
				...prev,
				socialLinks: {
					...prev.socialLinks,
					[key]: value
				}
			};
		});
	};

	const handleSkillChange = (index: number, field: string, value: string) => {
		setEditedData(prev => {
			if (!prev || !prev.skills) return null;
			const newSkills = [...prev.skills];
			newSkills[index] = {
				...newSkills[index],
				[field]: field === 'level' ? parseInt(value) : value
			};
			return { ...prev, skills: newSkills };
		});
	};

	const handleExperienceChange = (index: number, field: string, value: string) => {
		setEditedData(prev => {
			if (!prev || !prev.experience) return null;
			const newExperience = [...prev.experience];
			newExperience[index] = {
				...newExperience[index],
				[field]: value
			};
			return { ...prev, experience: newExperience };
		});
	};

	const handleEducationChange = (index: number, field: string, value: string) => {
		setEditedData(prev => {
			if (!prev || !prev.education) return null;
			const newEducation = [...prev.education];
			newEducation[index] = {
				...newEducation[index],
				[field]: value
			};
			return { ...prev, education: newEducation };
		});
	};

	const handleSaveChanges = () => {
		if (editedData) {
			setProfileData(editedData);
			// Here you would typically make an API call to save the changes to your backend
			setIsEditModalOpen(false);
		}
	};

  if (!profileData) {
    return (
      <div className={`min-h-screen ${settings.darkMode ? 'bg-gray-900' : 'bg-gray-50'} pt-2 px-4 sm:px-6 lg:px-8 flex flex-col items-center`}>
        <p className={`text-lg ${settings.darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Профиль не найден</p>
        <button
          onClick={() => navigate('/team')}
          className="mt-4 text-[var(--accent-color)] hover:underline text-lg"
          aria-label="Вернуться к списку команды"
        >
          Вернуться к команде
        </button>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${settings.darkMode ? 'bg-gray-900' : 'bg-gray-50'} pt-2 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => navigate('/team')}
            className="text-[var(--accent-color)] hover:underline text-lg"
            aria-label="Вернуться к списку команды"
          >
            ← Назад к команде
          </button>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="bg-[var(--accent-color)] text-white px-4 py-2 rounded-lg hover:bg-[color-mix(in_srgb,var(--accent-color),black_15%)] transition-colors duration-200"
            aria-label="Редактировать профиль"
          >
            Редактировать профиль
          </button>
        </div>
        
        <div className={`rounded-xl shadow-lg overflow-hidden ${settings.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-neutral-400/20'} border`}>
          <div className="lg:flex">
            <div className={`lg:w-1/3 p-8 ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <div className="text-center">
                <img
                  src={profileData.image || '/images/default-profile.png'}
                  alt={profileData.name}
                  className="w-48 h-48 rounded-full object-cover mx-auto mb-6 border-4 border-white shadow-md"
                  onError={(e) => (e.currentTarget.src = '/images/default-profile.png')}
                />
                <h1 className={`text-3xl font-bold ${settings.darkMode ? 'text-white' : 'text-gray-800'}`}>{profileData.name}</h1>
                <p className="text-xl text-[var(--accent-color)] mt-2">{profileData.position}</p>
              </div>

              {Object.keys(profileData.socialLinks || {}).length > 0 && (
                <div className="mt-8">
                  <h3 className={`text-lg font-semibold ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>Контакты</h3>
                  <div className="space-y-3">
                    {Object.entries(profileData.socialLinks || {}).map(([key, url]) => {
                      if (!url || !socialIcons[key as keyof typeof socialIcons]) return null;
                      return (
                        <a
                          key={key}
                          href={url}
                          className={`flex items-center ${settings.darkMode ? 'text-gray-300 hover:text-[var(--accent-color)]' : 'text-gray-600 hover:text-[var(--accent-color)]'} transition-colors`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${key} ${profileData?.name}`}
                        >
                          <img src={socialIcons[key as keyof typeof socialIcons]} alt={key} className="w-5 h-5 mr-3" />
                          <span>{url.split('/').pop()}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {profileData.skills?.length > 0 && (
                <div className="mt-8">
                  <h3 className={`text-lg font-semibold ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>Навыки</h3>
                  <div className="space-y-4">
                    {profileData.skills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className={`text-sm font-medium ${settings.darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{skill.name}</span>
                          <span className={`text-sm ${settings.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{skill.level}%</span>
                        </div>
                        <div className={`w-full ${settings.darkMode ? 'bg-gray-600' : 'bg-gray-200'} rounded-full h-2`} role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
                          <div
                            className="bg-[var(--accent-color)] h-2 rounded-full"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="md:w-2/3 p-8">
              <h2 className={`text-2xl font-bold ${settings.darkMode ? 'text-white' : 'text-gray-800'} mb-6`}>Обо мне</h2>
              <p className={`${settings.darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed mb-8`}>{profileData.description}</p>

              {profileData.experience?.length > 0 && (
                <div className="mb-10">
                  <h3 className={`text-xl font-bold ${settings.darkMode ? 'text-white' : 'text-gray-800'} mb-6`}>Опыт работы</h3>
                  <div className="space-y-6">
                    {profileData.experience.map((exp, index) => (
                      <div key={index} className="border-l-2 border-[var(--accent-color)] pl-5 py-1">
                        <h4 className={`text-lg font-semibold ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{exp.position}</h4>
                        <p className={`${settings.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{exp.company} • {exp.period}</p>
                        <p className={`${settings.darkMode ? 'text-gray-300' : 'text-gray-600'} mt-2`}>{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {profileData.education?.length > 0 && (
                <div>
                  <h3 className={`text-xl font-bold ${settings.darkMode ? 'text-white' : 'text-gray-800'} mb-6`}>Образование</h3>
                  <div className="space-y-6">
                    {profileData.education.map((edu, index) => (
                      <div key={index} className="border-l-2 border-[var(--accent-color)] pl-5 py-1">
                        <h4 className={`text-lg font-semibold ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{edu.degree}</h4>
                        <p className={`${settings.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{edu.institution} • {edu.period}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && editedData && (
        <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className={`rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto ${settings.darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className={`text-2xl font-bold ${settings.darkMode ? 'text-white' : 'text-gray-800'}`}>Редактировать профиль</h2>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className={settings.darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-500 hover:text-gray-700'}
                  aria-label="Закрыть модальное окно"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Имя</label>
                    <input
                      type="text"
                      name="name"
                      value={editedData.name || ''}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Должность</label>
                    <input
                      type="text"
                      name="position"
                      value={editedData.position || ''}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Описание</label>
                  <textarea
                    name="description"
                    value={editedData.description || ''}
                    onChange={handleInputChange}
                    rows={4}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Ссылка на фото</label>
                  <input
                    type="text"
                    name="image"
                    value={editedData.image || ''}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
                  />
                </div>

                <div>
                  <h3 className={`text-lg font-semibold mb-3 ${settings.darkMode ? 'text-gray-300' : 'text-gray-800'}`}>Социальные сети</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(editedData.socialLinks || {}).map(([key, value]) => (
                      <div key={key}>
                        <label className={`block text-sm font-medium mb-1 capitalize ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{key}</label>
                        <input
                          type="text"
                          value={value || ''}
                          onChange={(e) => handleSocialLinkChange(key, e.target.value)}
                          className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className={`text-lg font-semibold mb-3 ${settings.darkMode ? 'text-gray-300' : 'text-gray-800'}`}>Навыки</h3>
                  <div className="space-y-4">
                    {editedData.skills?.map((skill, index) => (
                      <div key={index} className={`p-4 rounded-lg ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Название навыка</label>
                            <input
                              type="text"
                              value={skill.name || ''}
                              onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                            />
                          </div>
                          <div>
                            <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Уровень (%)</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={skill.level || 0}
                              onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className={`text-lg font-semibold mb-3 ${settings.darkMode ? 'text-gray-300' : 'text-gray-800'}`}>Опыт работы</h3>
                  <div className="space-y-4">
                    {editedData.experience?.map((exp, index) => (
                      <div key={index} className={`p-4 rounded-lg ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Должность</label>
                            <input
                              type="text"
                              value={exp.position || ''}
                              onChange={(e) => handleExperienceChange(index, 'position', e.target.value)}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                            />
                          </div>
                          <div>
                            <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Компания</label>
                            <input
                              type="text"
                              value={exp.company || ''}
                              onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Период</label>
                            <input
                              type="text"
                              value={exp.period || ''}
                              onChange={(e) => handleExperienceChange(index, 'period', e.target.value)}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Описание</label>
                          <textarea
                            value={exp.description || ''}
                            onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                            rows={3}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className={`text-lg font-semibold mb-3 ${settings.darkMode ? 'text-gray-300' : 'text-gray-800'}`}>Образование</h3>
                  <div className="space-y-4">
                    {editedData.education?.map((edu, index) => (
                      <div key={index} className={`p-4 rounded-lg ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Степень</label>
                            <input
                              type="text"
                              value={edu.degree || ''}
                              onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                            />
                          </div>
                          <div>
                            <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Учреждение</label>
                            <input
                              type="text"
                              value={edu.institution || ''}
                              onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={`block text-sm font-medium mb-1 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Период</label>
                          <input
                            type="text"
                            value={edu.period || ''}
                            onChange={(e) => handleEducationChange(index, 'period', e.target.value)}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] ${settings.darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'border-gray-300'}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    onClick={() => setIsEditModalOpen(false)}
                    className={`px-4 py-2 border rounded-lg ${settings.darkMode ? 'border-gray-600 text-white hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} transition-colors`}
                  >
                    Отмена
                  </button>
                  <button
                    onClick={handleSaveChanges}
                    className="px-4 py-2 bg-[var(--accent-color)] text-white rounded-lg hover:bg-[color-mix(in_srgb,var(--accent-color),black_15%)]"
                  >
                    Сохранить изменения
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;