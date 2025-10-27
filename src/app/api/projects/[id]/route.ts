import { NextResponse } from "next/server";
import dbConnection from "@/lib/db";
import Project from "@/models/project";



//App Router de Next.js 16

//  GET

//en Next.js 15 y 16, params ya no llega como un objeto sincronizado, sino como una promesa (Promise) que debes esperar (await) antes de usar.
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  //  Primero esperas el resultado de la promesa
  const { id } = await context.params;

  try {
    await dbConnection();
    const project = await Project.findById(id);

    if (!project)
      return NextResponse.json({ message: "Proyecto no encontrado" }, { status: 404 });

    return NextResponse.json(project, { status: 200 });
  } catch (error) {
    console.error("❌ Error en GET ID:", error);
    return NextResponse.json({ message: "Error al obtener proyecto" }, { status: 500 });
  }
}

// PUT
export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await dbConnection();
    const updates = await request.json();
    const updated = await Project.findByIdAndUpdate(id, updates, { new: true });

    if (!updated)
      return NextResponse.json({ message: "Proyecto no encontrado" }, { status: 404 });

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error("❌ Error en PUT:", error);
    return NextResponse.json({ message: "Error al actualizar proyecto" }, { status: 500 });
  }
}

//  DELETE
export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await dbConnection();
    const deleted = await Project.findByIdAndDelete(id);

    if (!deleted)
      return NextResponse.json({ message: "Proyecto no encontrado" }, { status: 404 });

    return NextResponse.json({ message: "Proyecto eliminado correctamente" }, { status: 200 });
  } catch (error) {
    console.error("❌ Error en DELETE:", error);
    return NextResponse.json({ message: "Error al eliminar proyecto" }, { status: 500 });
  }
}
