import React from 'react';

const OurProjects: React.FC = () => {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Our Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[1, 2, 3].map((project) => (
          <div key={project} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">Project {project}</h3>
            <p className="mt-2 text-gray-600">
              A brief description of an exciting project we worked on.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurProjects;