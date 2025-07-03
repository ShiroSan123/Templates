import React from 'react';
import { useNavigate } from 'react-router-dom';
import { teamMembers, TeamMember } from '../../data/teamData';

const OurTeam: React.FC<{ tags?: string[] }> = ({ tags = [] }) => {
	const navigate = useNavigate();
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
		navigate(`/team/${profilePath}`);
	};

	return (
		<section className={`py-20 ${className}`}>
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				<h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
					Наша командаprofilePath
				</h2>
				<p className="text-center text-[--neutral-darkgray] mb-16 max-w-2xl mx-auto">
					Профессионалы, которые превращают ваши идеи в работающие digital-продукты
				</p>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
					{teamMembers.map((member: TeamMember) => (
						<div
							key={member.id}
							className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white shadow-teal-300/50 hover:shadow-teal-500/40 cursor-pointer"
							onClick={() => handleCardClick(member.profilePath)}
						>
							<div className="h-full flex flex-col">
								<div className="h-64 overflow-hidden relative">
									<img
										src={member.image}
										alt={member.name}
										className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
									/>
									<div className="absolute inset-0 transition-opacity duration-300" />
								</div>
								<div className="p-6 flex-grow">
									<h3 className="text-xl font-bold mb-2 group-hover:text-[var(--accent-color)] transition-colors duration-300">
										{member.name}
									</h3>
									<p className="text-[var(--accent-color)] font-medium mb-4">{member.position}</p>
									<p className="text-gray-600 mb-6 line-clamp-3">{member.description}</p>

									{Object.keys(member.socialLinks).length > 0 && (
										<div className="flex space-x-4 mt-auto pt-4 border-t border-gray-100">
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