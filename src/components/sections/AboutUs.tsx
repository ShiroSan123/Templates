import React from 'react';

interface AboutUsProps {
  tags?: string[];
}

const AboutUs: React.FC<AboutUsProps> = ({ tags = [] }) => {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto text-[--neutral-darkgray] px-6">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10 subtle-glow">
          🤩 Добро пожаловать в сообщество Lory
        </h2>
        <p className="text-lg mb-8">
          Мы — команда энтузиастов, которая создаёт современные веб- и мобильные приложения, сайты, сервисы и цифровые решения для бизнеса. Нас отличают внимание к деталям, глубокая экспертиза и любовь к технологиям.
        </p>
        <h3 className="text-2xl font-semibold font-orbitron text-[var(--accent-color)] mb-6 subtle-glow">
          Здесь вы сможете узнать:
        </h3>
        <ul className="space-y-4 mb-8">
          <li className="flex items-start">
            <span className="text-[var(--accent-color)] mr-2">✅</span>
            <span>о наших последних проектах,</span>
          </li>
          <li className="flex items-start">
            <span className="text-[var(--accent-color)] mr-2">✅</span>
            <span>технологиях, которые мы используем,</span>
          </li>
          <li className="flex items-start">
            <span className="text-[var(--accent-color)] mr-2">✅</span>
            <span>том, как развивается наша компания,</span>
          </li>
          <li className="flex items-start">
            <span className="text-[var(--accent-color)] mr-2">✅</span>
            <span>даже найти возможность присоединиться к нашей команде.</span>
          </li>
        </ul>
        <p className="text-lg mb-8">
          Мы только начинаем, но уже строим планы на будущее — расширяем направления, осваиваем новые технологии и создаём продукты, которыми будут пользоваться тысячи людей.
        </p>
        <p className="text-lg">
          Подписывайтесь, участвуйте в обсуждениях, задавайте вопросы и следите за нашим ростом! 👋
        </p>
        <div className="text-center mt-10">
          <button className="btn-neutral transition-all duration-300">
            Присоединиться к сообществу
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;