import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { teamMembers, TeamMember } from '../../data/teamData';

const Profile: React.FC = () => {
	const navigate = useNavigate();
	const { id } = useParams<{ id: string }>();
	const [profileData, setProfileData] = useState<TeamMember | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	const socialIcons = {
		telegram: '/images/social/telegram.svg',
		phone: '/images/social/phone.svg',
		email: '/images/social/email.svg',
		instagram: '/images/social/instagram.svg',
		github: '/images/social/github.svg',
	};

	const member = useMemo(() => {
		if (!id || isNaN(Number(id)) || !teamMembers.length) return null;
		return teamMembers.find((m) => m.id === Number(id)) || null;
	}, [id]);

	useEffect(() => {
		setIsLoading(true);
		setProfileData(member);
		setIsLoading(false);
	}, [member]);

	const renderSocialLink = (key: keyof typeof socialIcons, url: string, label: string) => {
		if (!url || !socialIcons[key]) return null;
		return (
			<a
				href={url}
				className="flex items-center text-gray-600 hover:text-[var(--accent-color)] transition-colors"
				target="_blank"
				rel="noopener noreferrer"
				aria-label={`${label} ${profileData?.name}`}
			>
				<img src={socialIcons[key]} alt={label} className="w-5 h-5 mr-3" />
				<span>{url.split('/').pop()}</span>
			</a>
		);
	};

	if (isLoading || !profileData) {
		return (
			<div className="min-h-screen bg-gray-50 pt-2 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
				{isLoading ? (
					<p className="text-lg text-gray-600">Загрузка...</p>
				) : (
					<>
						<p className="text-lg text-gray-600">Профиль не найден</p>
						<button
							onClick={() => navigate('/team')}
							className="mt-4 text-[var(--accent-color)] hover:underline text-lg"
							aria-label="Вернуться к списку команды"
						>
							Вернуться к команде
						</button>
					</>
				)}
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50 pt-2 px-4 sm:px-6 lg:px-8">
			<div className="max-w-6xl mx-auto">
				<button
					onClick={() => navigate('/team')}
					className="mb-4 text-[var(--accent-color)] hover:underline text-lg"
					aria-label="Вернуться к списку команды"
				>
					← Назад к команде
				</button>
				<div className="bg-white rounded-xl shadow-lg overflow-hidden border border-neutral-400/20">
					<div className="lg:flex">
						<div className="lg:w-1/3 p-8 bg-gray-50">
							<div className="text-center">
								<img
									src={profileData.image || '/images/default-profile.png'}
									alt={profileData.name}
									className="w-48 h-48 rounded-full object-cover mx-auto mb-6 border-4 border-white shadow-md"
									onError={(e) => (e.currentTarget.src = '/images/default-profile.png')}
								/>
								<h1 className="text-3xl font-bold text-gray-800">{profileData.name}</h1>
								<p className="text-xl text-[var(--accent-color)] mt-2">{profileData.position}</p>
							</div>

							{Object.keys(profileData.socialLinks || {}).length > 0 && (
								<div className="mt-8">
									<h3 className="text-lg font-semibold text-gray-700 mb-4">Контакты</h3>
									<div className="space-y-3">
										{Object.entries(profileData.socialLinks || {}).map(([key, url]) =>
											renderSocialLink(key as keyof typeof socialIcons, url, key.charAt(0).toUpperCase() + key.slice(1))
										)}
									</div>
								</div>
							)}

							{profileData.skills?.length > 0 && (
								<div className="mt-8">
									<h3 className="text-lg font-semibold text-gray-700 mb-4">Навыки</h3>
									<div className="space-y-4">
										{profileData.skills.map((skill, index) => (
											<div key={index}>
												<div className="flex justify-between mb-1">
													<span className="text-sm font-medium text-gray-600">{skill.name}</span>
													<span className="text-sm text-gray-500">{skill.level}%</span>
												</div>
												<div className="w-full bg-gray-200 rounded-full h-2" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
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
							<h2 className="text-2xl font-bold text-gray-800 mb-6">Обо мне</h2>
							<p className="text-gray-600 leading-relaxed mb-8">{profileData.description}</p>

							{profileData.experience?.length > 0 && (
								<div className="mb-10">
									<h3 className="text-xl font-bold text-gray-800 mb-6">Опыт работы</h3>
									<div className="space-y-6">
										{profileData.experience.map((exp, index) => (
											<div key={index} className="border-l-2 border-[var(--accent-color)] pl-5 py-1">
												<h4 className="text-lg font-semibold text-gray-700">{exp.position}</h4>
												<p className="text-gray-500">{exp.company} • {exp.period}</p>
												<p className="text-gray-600 mt-2">{exp.description}</p>
											</div>
										))}
									</div>
								</div>
							)}

							{profileData.education?.length > 0 && (
								<div>
									<h3 className="text-xl font-bold text-gray-800 mb-6">Образование</h3>
									<div className="space-y-6">
										{profileData.education.map((edu, index) => (
											<div key={index} className="border-l-2 border-[var(--accent-color)] pl-5 py-1">
												<h4 className="text-lg font-semibold text-gray-700">{edu.degree}</h4>
												<p className="text-gray-500">{edu.institution} • {edu.period}</p>
											</div>
										))}
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Profile;