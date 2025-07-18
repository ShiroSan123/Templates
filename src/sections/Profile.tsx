import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/shared/utils/supabaseClient';
import { useAppContext } from '@/app/AppContext';
import type { Profile } from '@/shared/types';
import { useAuth } from '@/shared/context/AuthContext';

const emptyProfile = (): Profile => ({
  id: '',
  name: '',
  skills: [],
  experience: [],
  education: [],
  social_links: {},
});

const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
	const { settings } = useAppContext();
	const { logout } = useAuth();
	const navigate = useNavigate();

  /* ---------------- state ---------------- */
  const [profile, setProfile]   = useState<Profile | null>(null);
  const [edit, setEdit]         = useState<Profile | null>(null);
  const [loading, setLoading]   = useState(true);
  const [isOwn, setIsOwn]       = useState(false); // true = current user can edit

  /* ---------------- fetch ---------------- */
  const fetchProfile = async () => {
		setLoading(true);

		/* 1. Получаем текущего пользователя */
		const { data: user } = await supabase.auth.getUser();
		const uid = id || user?.user?.id;
		if (!uid) return;

		/* 2. Смотрим профиль */
		let { data, error } = await supabase
			.from('profiles')
			.select('*')
			.eq('id', uid)
			.single();

		/* 3. Если профиля нет – создаём пустой */
		if (!data) {
			const empty = emptyProfile();
			empty.id = uid;
			await supabase.from('profiles').insert(empty);
			data = empty;
		}

		if (error) {
			console.error(error);
			setLoading(false);
			return;
		}

		setProfile({
			...data,
			skills: data.skills || [],
			experience: data.experience || [],
			education: data.education || [],
			social_links: data.social_links || {},
		});
		setEdit({ ...data });
		setIsOwn(user?.user?.id === data.id);
		setLoading(false);
	};

  useEffect(() => {
		fetchProfile();
	}, [id]);

  /* -------------- handlers -------------- */
  const handleSave = async () => {
    if (!edit) return;
    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: edit.id,
        name: edit.name,
        position: edit.position,
        image: edit.image,
        description: edit.description,
        skills: edit.skills,
        experience: edit.experience,
        education: edit.education,
        social_links: edit.social_links,
      });
    if (!error) {
      setProfile(edit);
      setEdit(null);
    }
  };

	const handleLogout = async () => {
		try {
			await logout();
			navigate('/login');
		} catch (err) {
			console.error('Logout failed', err);
		}
	};

  /* -------------- render -------------- */
  if (loading) return <div className="p-8 text-center">Загрузка…</div>;
	if (!profile) return (
		<div className="p-8 text-center">
			Профиль не найден
			<button onClick={() => navigate('/team')}>← Назад</button>
		</div>
	);

  /* -------------- helpers -------------- */
  const dark = settings.darkMode;
  const socialIcons = {
    telegram: dark ? '/images/social/telegram-white.svg' : '/images/social/telegram.svg',
    phone: dark ? '/images/social/phone-white.svg' : '/images/social/phone.svg',
    email: dark ? '/images/social/email-white.svg' : '/images/social/email.svg',
    instagram: dark ? '/images/social/instagram-white.svg' : '/images/social/instagram.svg',
    github: dark ? '/images/social/github-white.svg' : '/images/social/github.svg',
  };

  /* ---------- editable vs read-only ---------- */
  const data = edit ?? profile;
  const editing = Boolean(edit);

  /* ---------- UI identical to yours ---------- */
  /*  (omitted for brevity – keep your layout exactly as before)
      Just replace every:
        profileData  →  data
        editedData   →  edit
        handle...    →  update state via setEdit
  */

  return (
    <div className={`min-h-screen ${dark ? 'bg-gray-900' : 'bg-gray-50'} pt-2 px-4 sm:px-6 lg:px-8`}>
      {/* верхняя панель */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-4">
				<button onClick={() => navigate('/team')} className="text-[var(--accent-color)] hover:underline">
					← Назад к команде
				</button>

				<div className="flex gap-3">
					{isOwn && (
						<>
							<button
								onClick={handleLogout}
								className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
							>
								Выйти
							</button>
							<button
								onClick={() => setEdit(editing ? null : { ...profile })}
								className="bg-[var(--accent-color)] text-white px-4 py-2 rounded-lg"
							>
								{editing ? 'Отмена' : 'Редактировать'}
							</button>
						</>
					)}
				</div>
			</div>

      {/* карточка профиля */}
      <div className={`rounded-xl shadow-lg overflow-hidden ${dark ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="lg:flex">
          {/* левая колонка */}
          <div className={`lg:w-1/3 p-8 ${dark ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className="text-center">
              <img
                src={data.image || '/images/default-profile.png'}
                alt={data.name}
                className="w-48 h-48 rounded-full object-cover mx-auto mb-6"
              />
              <h1 className={`text-3xl font-bold ${dark ? 'text-white' : 'text-gray-800'}`}>{data.name}</h1>
              <p className="text-xl text-[var(--accent-color)] mt-2">{data.position}</p>
            </div>

            {/* contacts */}
            {Object.keys(data.social_links).length > 0 && (
              <div className="mt-8">
                <h3 className={`text-lg font-semibold ${dark ? 'text-gray-300' : 'text-gray-700'} mb-4`}>Контакты</h3>
                <div className="space-y-3">
                  {Object.entries(data.social_links).map(([key, url]) =>
                    url ? (
                      <a key={key} href={url} target="_blank" rel="noopener noreferrer"
                         className={`flex items-center ${dark ? 'text-gray-300 hover:text-[var(--accent-color)]' : 'text-gray-600 hover:text-[var(--accent-color)]'}`}>
                        <img src={socialIcons[key as keyof typeof socialIcons]} alt={key} className="w-5 h-5 mr-3" />
                        <span>{url.split('/').pop()}</span>
                      </a>
                    ) : null
                  )}
                </div>
              </div>
            )}

            {/* skills */}
            {data.skills.length > 0 && (
              <div className="mt-8">
                <h3 className={`text-lg font-semibold ${dark ? 'text-gray-300' : 'text-gray-700'} mb-4`}>Навыки</h3>
                <div className="space-y-4">
                  {data.skills.map((s, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1">
                        <span>{s.name}</span>
                        <span>{s.level}%</span>
                      </div>
                      <div className={`w-full ${dark ? 'bg-gray-600' : 'bg-gray-200'} rounded-full h-2`}>
                        <div className="bg-[var(--accent-color)] h-2 rounded-full" style={{ width: `${s.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* правая колонка */}
          <div className="lg:w-2/3 p-8">
            <h2 className={`text-2xl font-bold ${dark ? 'text-white' : 'text-gray-800'} mb-6`}>Обо мне</h2>
            {editing ? (
              <textarea
                value={data.description || ''}
                onChange={e => setEdit({ ...data, description: e.target.value })}
                rows={4}
                className={`w-full px-4 py-2 border rounded-lg ${dark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`}
              />
            ) : (
              <p className={`${dark ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>{data.description}</p>
            )}

            {/* experience */}
            {data.experience.length > 0 && (
              <div className="mt-10">
                <h3 className={`text-xl font-bold mb-6 ${dark ? 'text-white' : 'text-gray-800'}`}>Опыт работы</h3>
                {data.experience.map((exp, i) => (
                  <div key={i} className="border-l-2 border-[var(--accent-color)] pl-5 mb-6">
                    <h4 className={`text-lg font-semibold ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{exp.position}</h4>
                    <p className={`${dark ? 'text-gray-400' : 'text-gray-500'}`}>{exp.company} • {exp.period}</p>
                    <p className={`mt-2 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* education */}
            {data.education.length > 0 && (
              <div className="mt-10">
                <h3 className={`text-xl font-bold mb-6 ${dark ? 'text-white' : 'text-gray-800'}`}>Образование</h3>
                {data.education.map((edu, i) => (
                  <div key={i} className="border-l-2 border-[var(--accent-color)] pl-5 mb-6">
                    <h4 className={`text-lg font-semibold ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{edu.degree}</h4>
                    <p className={`${dark ? 'text-gray-400' : 'text-gray-500'}`}>{edu.institution} • {edu.period}</p>
                  </div>
                ))}
              </div>
            )}

            {editing && (
              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleSave}
                  className="bg-[var(--accent-color)] text-white px-6 py-2 rounded-lg"
                >
                  Сохранить
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;