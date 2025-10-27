"use client";

import { useEffect, useState } from "react";
import { getProjects } from "@/services/project";
import { Project } from "@/interfaces/intercafe";
import NavMain from "@/components/navMain/NavMain";
import PortaCard from "@/components/PortfolioCard/portaCard";
import ProjectModal from "@/components/PortfolioCard/ProjectModal/ProjectModal";

export default function PortafolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        if (Array.isArray(data)) setProjects(data);
      } catch (error) {
        console.error("❌ Error al cargar proyectos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-[#e4efe2] text-green-900">
        Cargando proyectos...
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-[#e4efe2] text-green-900">
      <NavMain />

      <section
        className="relative flex flex-col items-center justify-center w-full min-h-screen bg-cover bg-center bg-no-repeat px-6 py-12"
        style={{ backgroundImage: "url('/images/home/fondo_manos.png')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <h1 className="relative z-10 text-[8vw] md:text-[5vw] text-green-400 font-extrabold uppercase tracking-tight mb-12">
          Portafolio
        </h1>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl">
          {projects.length > 0 ? (
            projects.map((project, index) => (
              <PortaCard
                key={index}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))
          ) : (
            <p className="text-green-300 text-sm">
              No hay proyectos registrados todavía.
            </p>
          )}
        </div>
      </section>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
