import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to Our Company</h2>
      <p className="text-lg max-w-2xl mx-auto">
        Discover our innovative solutions and join us in shaping the future.
      </p>
      <button className="mt-6 bg-white text-blue-600 px-6 py-2 rounded-full hover:bg-gray-100">
        Learn More
      </button>
    </section>
  );
};

export default Hero;