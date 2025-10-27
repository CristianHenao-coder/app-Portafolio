import { NextResponse } from "next/server";
import dbConnection from "@/lib/db"; // conexión a MongoDB
import Project from "@/models/project"; // modelo del proyecto

// 🔹 GET: obtener todos los proyectos
export async function GET() {
  try {
    await dbConnection(); // Conectamos a la BD
    const projects = await Project.find(); // Buscamos todos
    return NextResponse.json(projects, { status: 200 }); // Enviamos resultado
  } catch (error) {
    console.error("❌ Error en GET:", error);
    return NextResponse.json({ message: "Error al obtener proyectos" }, { status: 500 });
  }
}

// 🔹 POST: crear un nuevo proyecto
export async function POST(request: Request) {
  try {
    await dbConnection();
    const body = await request.json(); // Extraemos datos del cuerpo
    const { title, description, image, language } = body;

    if (!title || !description || !image || !language) {
      return NextResponse.json({ message: "Faltan campos" }, { status: 400 });
    }

    const newProject = await Project.create({ title, description, image, language });
    return NextResponse.json(newProject, { status: 201 });
  } catch (error) {
    console.error("❌ Error en POST:", error);
    return NextResponse.json({ message: "Error al crear proyecto" }, { status: 500 });
  }
}
