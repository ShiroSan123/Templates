import React from 'react';

const OurStack: React.FC<{ tags?: string[] }> = ({ tags = [] }) => {
  const className = tags.includes('glass')
    ? 'bg-glass'
    : tags.includes('gradient')
    ? 'bg-gradient'
    : 'bg-solid';

  return (
    <section className={`py-20 ${className}`}>
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10 subtle-glow">
          Наш стэк
        </h2>
        <p className="text-center text-[--neutral-darkgray]">
          Здесь мы расскажем о технологиях, которые используем в наших проектах.
        </p>
      </div>
    </section>
  );
};

export default OurStack;