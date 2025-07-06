import React from 'react';

interface Top5Props {
  tags?: string[];
}

const Top5: React.FC<Top5Props> = ({ tags = [] }) => {
  return (
    <section className="py-20 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">Топ-5 достижений</h2>
      <ul className="w-full mx-auto space-y-6 grid md:grid-cols-2 gap-x-5">
        {[1, 2, 3, 4, 5].map((item) => (
          <li key={item} className="bg-white p-6 rounded-lg shadow-md card-hover subtle-glow">
            <h3 className="text-lg font-semibold text-[var(--accent-color)] font-orbitron">Достижение {item}</h3>
            <p className="text-[--neutral-darkgray]">Веха на пути к совершенству.</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Top5;