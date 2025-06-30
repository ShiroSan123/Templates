import React from 'react';
import { Link } from 'react-router-dom';

interface TeamMember {
  id: number;
  name: string;
  position: string;
  description: string;
  image: string;
  profilePath: string;
  socialLinks?: {
    telegram?: string;
    phone?: string;
    email?: string;
    instagram?: string;
    github?: string;
  };
}

const OurTeam: React.FC<{ tags?: string[] }> = ({ tags = [] }) => {
  const className = tags.includes('glass')
    ? 'bg-glass'
    : tags.includes('gradient')
    ? 'bg-gradient'
    : 'bg-solid';

  // Данные о членах команды
  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'Харлампьев Ренат',
      position: 'Fullstack developer',
      description: 'Основатель компании с 10-летним опытом в веб-разработке',
      image: '/images/team/renat.jpg',
      profilePath: '/team/RenatProfile',
      socialLinks: {
        telegram: 'https://t.me/ShiruiSan',
        email: 'mailto:renat@example.com',
        github: 'https://github.com/renat-dev',
      },
    },
    {
      id: 2,
      name: 'Перьмяков Никита',
      position: 'UI/UX Designer',
      description: 'Специалист по созданию интуитивно понятных интерфейсов',
      image: '/images/team/nikita.jpg',
      profilePath: '/team/nikita',
      socialLinks: {
        instagram: 'https://instagram.com/nikita_designer',
        phone: 'tel:+79991234567',
      },
    },
    {
      id: 3,
      name: 'Иванов Михаил',
      position: 'Backend Developer',
      description: 'Эксперт по серверной части и архитектуре приложений',
      image: '/images/team/mikhail.jpg',
      profilePath: '/team/mikhail',
      socialLinks: {
        github: 'https://github.com/mikhail-code',
        email: 'mailto:mikhail@example.com',
      },
    },
    {
      id: 4,
      name: 'Габышев Давид',
      position: 'Project Manager',
      description: 'Организует рабочие процессы и коммуникацию в команде',
      image: '/images/team/david.jpg',
      profilePath: '/team/david',
      socialLinks: {
        phone: 'tel:+79997654321',
        telegram: 'https://t.me/david_manager',
      },
    },
    {
      id: 5,
      name: 'Стручков Радислав',
      position: 'Project Manager',
      description: 'Организует рабочие процессы и коммуникацию в команде',
      image: '/images/team/david.jpg',
      profilePath: '/team/radislav',
      socialLinks: {
        phone: 'tel:+79997654321',
        telegram: 'https://t.me/david_manager',
      },
    },
    {
      id: 6,
      name: 'Аргунов Айсен',
      position: 'Project Manager',
      description: 'Организует рабочие процессы и коммуникацию в команде',
      image: '/images/team/david.jpg',
      profilePath: '/team/aysen',
      socialLinks: {
        phone: 'tel:+79997654321',
        telegram: 'https://t.me/david_manager',
      },
    },
  ];

  // Пути к иконкам соцсетей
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

  return (
    <section className={`py-20 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10 subtle-glow">
          Наша команда
        </h2>
        <p className="text-center text-[--neutral-darkgray] mb-16 max-w-2xl mx-auto">
          Профессионалы, которые превращают ваши идеи в работающие digital-продукты
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Link 
              key={member.id}
              to={member.profilePath}
              className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white"
            >
              <div className="h-full flex flex-col">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-[--accent-color] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-[--accent-color] font-medium mb-4">{member.position}</p>
                  <p className="text-gray-600 mb-6 line-clamp-3">{member.description}</p>
                  
                  {member.socialLinks && (
                    <div className="flex space-x-4 mt-auto pt-4 border-t border-gray-100">
                      {member.socialLinks.telegram && (
                        <a
                          href={member.socialLinks.telegram}
                          className="social-link text-gray-400 hover:text-[--accent-color] transition-colors duration-200"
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
                          className="social-link text-gray-400 hover:text-[--accent-color] transition-colors duration-200"
                          onClick={handleSocialClick}
                        >
                          <img src={socialIcons.phone} alt="Phone" className="h-5 w-5" />
                        </a>
                      )}
                      {member.socialLinks.email && (
                        <a
                          href={member.socialLinks.email}
                          className="social-link text-gray-400 hover:text-[--accent-color] transition-colors duration-200"
                          onClick={handleSocialClick}
                        >
                          <img src={socialIcons.email} alt="Email" className="h-5 w-5" />
                        </a>
                      )}
                      {member.socialLinks.instagram && (
                        <a
                          href={member.socialLinks.instagram}
                          className="social-link text-gray-400 hover:text-[--accent-color] transition-colors duration-200"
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
                          className="social-link text-gray-400 hover:text-[--accent-color] transition-colors duration-200"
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;