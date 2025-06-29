import React from 'react';

const Top5: React.FC = () => {
  return (
    <section className="py-16 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">Top 5 Achievements</h2>
      <ul className="max-w-2xl mx-auto space-y-4">
        {[1, 2, 3, 4, 5].map((item) => (
          <li key={item} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold">Achievement {item}</h3>
            <p className="text-gray-600">Description of our top achievement #{item}.</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Top5;