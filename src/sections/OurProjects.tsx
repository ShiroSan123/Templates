import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../shared/types";
import { DBourProjects } from "../data/OurProjects";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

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
    <section className="relative isolate py-24 sm:py-32">
      {/* background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--accent-color)]/10 via-transparent to-transparent" />

      {/* heading */}
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="font-orbitron text-4xl sm:text-5xl font-extrabold text-[var(--accent-color)] mb-8 flex justify-center items-center gap-3"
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

        {error && <p className="mt-6 text-[var(--accent-hover)]">{error}</p>}
      </div>

      {/* grid */}
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2">
        {loading ? (
          Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-[300px] rounded-2xl" />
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
                className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-md transition-shadow hover:shadow-xl"
              >
                <div className="mb-2 flex items-start justify-between">
                  <h3 className="flex items-center gap-2 font-orbitron text-lg font-semibold text-[var(--accent-color)]">
                    <span className="text-2xl">{project.icon}</span>
                    {project.title}
                  </h3>
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                      project.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {project.status === "completed" ? "Готов" : "В разработке"}
                  </span>
                </div>

                <p className="line-clamp-3 text-[--neutral-darkgray] leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-4">
                  <strong className="mb-1 block text-gray-800">Технологии:</strong>
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <li
                        key={i}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700"
                      >
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <strong className="mb-1 block text-gray-800">Участники:</strong>
                  <ul className="flex flex-wrap items-center gap-2">
                    {project.team_members.slice(0, 5).map((member, mi) => (
                      <span
                        key={mi}
                        className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-xs font-medium text-purple-700 ring-2 ring-white"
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
                      <span className="ml-1 text-xs text-gray-600">
                        +{project.team_members.length - 5}
                      </span>
                    )}
                  </ul>
                </div>

                <div className="mt-auto pt-4 flex justify-end gap-1 text-[var(--accent-color)]">
                  <span className="text-sm">Подробнее</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            </motion.div>
          ))
        ) : (
          <p className="col-span-full text-center text-[--neutral-darkgray]">Нет доступных проектов.</p>
        )}
      </div>
    </section>
  );
};

export default OurProjects;
