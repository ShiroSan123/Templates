import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import type { Project } from '../../types';
import { Link } from 'react-router-dom';

interface OurProjectsProps {
  tags?: string[];
}

const OurProjects: React.FC<OurProjectsProps> = ({ tags = [] }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState('');
  const authContext = useContext(AuthContext);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:3000/projects', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProjects(response.data);
      } catch (err) {
        setError('Ошибка загрузки проектов. Пожалуйста, войдите.');
      }
    };
    if (authContext?.user) {
      fetchProjects();
    }
  }, [authContext?.user]);

  return (
    <section className="py-20">
      <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">Наши проекты</h2>
      {error && <p className="text-[var(--accent-hover)] text-center mb-4">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.length > 0 ? (
          projects.map((project) => (
            <div key={project.id} className="bg-white p-6 rounded-lg shadow-md card-hover subtle-glow">
              <h3 className="text-xl font-semibold text-[var(--accent-color)] font-orbitron">{project.title}</h3>
              <p className="mt-2 text-[--neutral-darkgray]">{project.description}</p>
            </div>
          ))
        ) : (
          <p className="text-[--neutral-darkgray] text-center col-span-3">Нет доступных проектов.</p>
        )}
      </div>
    </section>
  );
};

export default OurProjects;