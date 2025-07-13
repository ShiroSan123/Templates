import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TeamMember, teamMembers } from '../data/teamData';
import { useAppContext } from '@/app/AppContext';

const OurTeam: React.FC<{ tags?: string[] }> = ({ tags = [] }) => {
  const navigate = useNavigate();
  const [members, setMembers] = useState<TeamMember[]>(teamMembers);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'cto' | 'lead' | 'dev'>('dev');
  const [showInviteForm, setShowInviteForm] = useState(false);
  const { settings } = useAppContext();
  const { darkMode } = settings;


  const className = tags.includes('glass')
    ? 'bg-glass'
    : tags.includes('gradient')
    ? 'bg-gradient'
    : 'bg-solid';

  const socialIcons = {
    telegram: '/images/social/telegram.svg',
    phone: '/images/social/phone.svg',
    email: '/images/social/email.svg',
    instagram: '/images/social/instagram.svg',
    github: '/images/social/github.svg',
  };

  const handleSocialClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleCardClick = (profilePath: string) => {
    navigate(`${profilePath}`);
  };

  const handleRoleChange = (memberId: number, newRole: 'cto' | 'lead' | 'dev') => {
    setMembers(members.map(member => 
      member.id === memberId ? { ...member, role: newRole } : member
    ));
  };

  const handleDeactivate = (memberId: number) => {
    setMembers(members.map(member => 
      member.id === memberId ? { ...member, isActive: false } : member
    ));
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    const newMember: TeamMember = {
      id: Math.max(...members.map(m => m.id)) + 1,
      name: email.split('@')[0],
      email,
      position: 'New Member',
      role,
      isActive: true,
      image: '/images/team/default-avatar.jpg',
      profilePath: `/profile/${email.split('@')[0]}`,
      description: 'New team member',
      socialLinks: {}
    };
    
    setMembers([...members, newMember]);
    setEmail('');
    setShowInviteForm(false);
  };

  // Стили для темной темы
  const darkModeStyles = {
    section: settings.darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900',
    card: settings.darkMode ? 'bg-gray-800' : 'bg-white',
    cardHover: settings.darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50',
    textPrimary: settings.darkMode ? 'text-white' : 'text-gray-900',
    textSecondary: settings.darkMode ? 'text-gray-300' : 'text-gray-600',
    border: settings.darkMode ? 'border-gray-700' : 'border-gray-200',
    input: settings.darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900',
    button: settings.darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600',
    shadow: settings.darkMode ? 'shadow-gray-800/50' : 'shadow-gray-200',
    inviteForm: settings.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200',
  };

  return (
    <section className={`py-20 ${className} ${darkModeStyles.section}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10">
          <h2 className={`text-4xl font-bold font-orbitron ${settings.darkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'}`}>
            Наша команда
          </h2>
          <button 
            onClick={() => setShowInviteForm(!showInviteForm)}
            className={`px-4 py-2 rounded-lg text-white transition-colors ${darkModeStyles.button}`}
          >
            {showInviteForm ? 'Отмена' : 'Пригласить'}
          </button>
        </div>

        {showInviteForm && (
          <div className={`mb-8 p-4 rounded-lg shadow-md ${darkModeStyles.inviteForm}`}>
            <h3 className={`text-xl font-semibold mb-4 ${darkModeStyles.textPrimary}`}>Пригласить нового участника</h3>
            <form onSubmit={handleInviteSubmit} className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email участника"
                className={`flex-grow p-2 border rounded ${darkModeStyles.input}`}
                required
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'cto' | 'lead' | 'dev')}
                className={`p-2 border rounded ${darkModeStyles.input}`}
              >
                <option value="cto">CTO</option>
                <option value="lead">Lead</option>
                <option value="dev">Developer</option>
              </select>
              <button 
                type="submit"
                className={`px-4 py-2 rounded text-white transition-colors ${darkModeStyles.button}`}
              >
                Отправить приглашение
              </button>
            </form>
          </div>
        )}

        <p className={`text-center mb-16 max-w-2xl mx-auto ${darkModeStyles.textSecondary}`}>
          Профессионалы, которые превращают ваши идеи в работающие digital-продукты
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.filter(member => member.isActive !== false).map((member: TeamMember) => (
            <div
              key={member.id}
              className={`group relative rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 ${darkModeStyles.card} ${darkModeStyles.cardHover} cursor-pointer ${darkModeStyles.shadow}`}
              onClick={() => handleCardClick(member.profilePath)}
            >
              <div className="h-full flex flex-col">
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <select
                      value={member.role || 'dev'}
                      onChange={(e) => handleRoleChange(member.id, e.target.value as 'cto' | 'lead' | 'dev')}
                      onClick={(e) => e.stopPropagation()}
                      className={`text-xs p-1 border rounded ${settings.darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-white border-gray-300'}`}
                    >
                      <option value="cto">CTO</option>
                      <option value="lead">Lead</option>
                      <option value="dev">Dev</option>
                    </select>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeactivate(member.id);
                      }}
                      className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                      Deactivate
                    </button>
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <h3 className={`text-xl font-bold mb-2 group-hover:text-[var(--accent-color)] transition-colors duration-300 ${darkModeStyles.textPrimary}`}>
                    {member.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className={`font-medium mb-4 ${settings.darkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'}`}>{member.position}</p>
                    <span className={`text-xs px-2 py-1 rounded ${settings.darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>
                      {member.role?.toUpperCase() || 'DEV'}
                    </span>
                  </div>
                  <p className={`mb-6 line-clamp-3 ${darkModeStyles.textSecondary}`}>{member.description}</p>

                  {Object.keys(member.socialLinks).length > 0 && (
                    <div className={`flex space-x-4 mt-auto pt-4 border-t ${darkModeStyles.border}`}>
                      {member.socialLinks.telegram && (
                        <a
                          href={member.socialLinks.telegram}
                          className="social-link text-gray-400 hover:text-[var(--accent-color)] transition-colors duration-200"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleSocialClick}
                        >
                          <img src={socialIcons.telegram} alt="Telegram" className="h-5 w-5" />
                        </a>
                      )}
                      {member.socialLinks.phone && (
                        <a
                          href={member.socialLinks.phone}
                          className="social-link text-gray-400 hover:text-[var(--accent-color)] transition-colors duration-200"
                          onClick={handleSocialClick}
                        >
                          <img src={socialIcons.phone} alt="Phone" className="h-5 w-5" />
                        </a>
                      )}
                      {member.socialLinks.email && (
                        <a
                          href={member.socialLinks.email}
                          className="social-link text-gray-400 hover:text-[var(--accent-color)] transition-colors duration-200"
                          onClick={handleSocialClick}
                        >
                          <img src={socialIcons.email} alt="Email" className="h-5 w-5" />
                        </a>
                      )}
                      {member.socialLinks.instagram && (
                        <a
                          href={member.socialLinks.instagram}
                          className="social-link text-gray-400 hover:text-[var(--accent-color)] transition-colors duration-200"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleSocialClick}
                        >
                          <img src={socialIcons.instagram} alt="Instagram" className="h-5 w-5" />
                        </a>
                      )}
                      {member.socialLinks.github && (
                        <a
                          href={member.socialLinks.github}
                          className="social-link text-gray-400 hover:text-[var(--accent-color)] transition-colors duration-200"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleSocialClick}
                        >
                          <img src={socialIcons.github} alt="GitHub" className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;