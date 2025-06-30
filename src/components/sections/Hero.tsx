import React from 'react';

interface HeroProps {
  tags?: string[];
}

const Hero: React.FC<HeroProps> = ({ tags = [] }) => {
  return (
    <section className="py-20 text-[--neutral-darkgray] text-center">
      <h2 className="text-5xl font-bold font-orbitron mb-6 text-[var(--accent-color)]">Добро пожаловать в Lory</h2>
      <p className="text-lg max-w-2xl mx-auto mb-8">
        Откройте для себя инновационные решения, созданные с страстью и точностью.
      </p>
      <button className="btn-neutral transition-all duration-300">
        Исследовать
      </button>
    </section>
  );
};

export default Hero;