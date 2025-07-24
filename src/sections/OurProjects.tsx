import React, { useEffect, useState, useMemo, useContext } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../shared/types";
import { DBourProjects } from "../data/OurProjects";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useAppContext } from "@/app/AppContext";

const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1 },
  }),
};

const FILTERS = [
  { label: "Все", value: "all" },
  { label: "Готовы", value: "completed" },
  { label: "В разработке", value: "in-progress" },
];

const OurProjects: React.FC = () => {
  const { settings } = useAppContext();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    // имитация API‑запроса
    const timer = setTimeout(() => {
      try {
        setProjects(DBourProjects);
      } catch (e) {
        setError("Ошибка загрузки проектов.");
      } finally {
        setLoading(false);
      }
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    if (filter === "completed") return projects.filter((p) => p.status === "completed");
    return projects.filter((p) => p.status !== "completed");
  }, [filter, projects]);

  return (
    <section className={`relative -z-10 isolate py-24 sm:py-32 ${settings.darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* background gradient */}
      <div className="absolute inset-0 -z-10" />

      {/* heading */}
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`font-orbitron text-4xl sm:text-5xl font-extrabold ${settings.darkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'} mb-8 flex justify-center items-center gap-3`}
        >
          <Sparkles className="w-8 h-8" /> Наши проекты
        </motion.h2>

        {/* filters */}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {FILTERS.map(({ label, value }) => (
            <Button
              key={value}
              variant={filter === value ? "default" : "outline"}
              size="sm"
              className="rounded-full"
              onClick={() => setFilter(value)}
            >
              {label}
            </Button>
          ))}
        </div>

        {error && <p className={`mt-6 ${settings.darkMode ? 'text-red-400' : 'text-[var(--accent-hover)]'}`}>{error}</p>}
      </div>

      {/* grid */}
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2">
        {loading ? (
          Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className={`h-[300px] rounded-2xl ${settings.darkMode ? 'bg-gray-800' : 'bg-gray-100'}`} />
          ))
        ) : filteredProjects.length > 0 ? (
          filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={fadeInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={idx}
            >
              <Link
                to={`/projects/${project.id}`}
                className={`flex h-full flex-col rounded-2xl p-6 shadow-md transition-shadow hover:shadow-xl ${
                  settings.darkMode 
                    ? 'bg-gray-800 hover:shadow-gray-700/50' 
                    : 'bg-white hover:shadow-gray-300'
                }`}
              >
                <div className="mb-2 flex items-start justify-between">
                  <h3 className={`flex items-center gap-2 font-orbitron text-lg font-semibold ${
                    settings.darkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'
                  }`}>
                    <span className="text-2xl">{project.icon}</span>
                    {project.title}
                  </h3>
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                      project.status === "completed"
                        ? settings.darkMode 
                          ? 'bg-green-900 text-green-200' 
                          : 'bg-green-100 text-green-700'
                        : settings.darkMode 
                          ? 'bg-yellow-900 text-yellow-200' 
                          : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {project.status === "completed" ? "Готов" : "В разработке"}
                  </span>
                </div>

                <p className={`line-clamp-3 leading-relaxed ${
                  settings.darkMode ? 'text-gray-300' : 'text-[--neutral-darkgray]'
                }`}>
                  {project.description}
                </p>

                <div className="mt-4">
                  <strong className={`mb-1 block ${
                    settings.darkMode ? 'text-gray-200' : 'text-gray-800'
                  }`}>Технологии:</strong>
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <li
                        key={i}
                        className={`rounded-full px-3 py-1 text-xs ${
                          settings.darkMode 
                            ? 'bg-blue-900 text-blue-200' 
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <strong className={`mb-1 block ${
                    settings.darkMode ? 'text-gray-200' : 'text-gray-800'
                  }`}>Участники:</strong>
                  <ul className="flex flex-wrap items-center gap-2">
                    {project.team_members.slice(0, 5).map((member, mi) => (
                      <span
                        key={mi}
                        className={`relative inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium ring-2 ${
                          settings.darkMode 
                            ? 'bg-purple-900 text-purple-200 ring-gray-700' 
                            : 'bg-purple-100 text-purple-700 ring-white'
                        }`}
                      >
                        {member.avatar ? (
                          <img
                            src={member.avatar.trim()}
                            alt={member.name}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          <span>{member.name.charAt(0)}</span>
                        )}
                      </span>
                    ))}
                    {project.team_members.length > 5 && (
                      <span className={`ml-1 text-xs ${
                        settings.darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        +{project.team_members.length - 5}
                      </span>
                    )}
                  </ul>
                </div>

                <div className={`mt-auto pt-4 flex justify-end gap-1 ${
                  settings.darkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'
                }`}>
                  <span className="text-sm">Подробнее</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            </motion.div>
          ))
        ) : (
          <p className={`col-span-full text-center ${
            settings.darkMode ? 'text-gray-400' : 'text-[--neutral-darkgray]'
          }`}>
            Нет доступных проектов.
          </p>
        )}
      </div>
    </section>
  );
};

export default OurProjects;