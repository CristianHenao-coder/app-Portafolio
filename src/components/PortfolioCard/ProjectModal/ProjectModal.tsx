"use client";

import Image from "next/image";
import Button from "@/components/buttton/button";
import { Project } from "@/interfaces/intercafe";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-[#111] text-white rounded-2xl p-8 max-w-md w-[90%] relative shadow-2xl border border-green-500/40">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-green-400 text-2xl font-bold hover:text-white"
        >
          ✕
        </button>

        <Image
          src={project.image || "/images/6.png"}
          alt={project.title || "Proyecto sin título"}
          width={500}
          height={300}
          className="rounded-lg mb-4"
        />

        <h2 className="text-2xl font-bold text-green-400 mb-3 uppercase">
          {project.title}
        </h2>

        <p className="text-sm text-gray-300 mb-6 leading-relaxed">
          {project.description}
        </p>

        <p className="text-xs text-green-300 mb-6 italic">
          {Array.isArray(project.language)
            ? project.language.join(", ")
            : "Sin lenguaje definido"}
        </p>

        <div className="flex gap-4">
          <Button
            text="Ver Proyecto"
            onClick={() => window.open(project.link || "#", "_blank")}
            variant="primary"
          />
         
        </div>
      </div>
    </div>
  );
}
