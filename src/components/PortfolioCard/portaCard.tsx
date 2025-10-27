"use client";

import Image from "next/image";
import styles from "./portaCard.module.css";
import { Project } from "@/interfaces/intercafe";

interface Props {
  project: Project;
  onClick: () => void;
}

export default function PortaCard({ project, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className={`${styles.card} cursor-pointer transform hover:scale-105 transition duration-300`}
    >
      <div className="relative w-full h-[220px] rounded-lg overflow-hidden">
        <Image
          src={project.image || "/images/5.png"}
          alt={project.title || "Proyecto sin título"}
          fill
          className="object-cover"
        />
      </div>

      <h2 className="text-green-400 font-bold text-xl mt-4 uppercase">
        {project.title || "Sin título"}
      </h2>

      <p className="text-sm text-white/80 mt-2 line-clamp-3">
        {project.description || "Sin descripción disponible."}
      </p>

      <p className="text-xs mt-3 text-green-300 italic">
        {Array.isArray(project.language)
          ? project.language.join(", ")
          : "Sin lenguaje definido"}
      </p>
    </div>
  );
}
