import { NextResponse } from "next/server";
import dbConnection from "@/lib/db";
import Contact from "@/models/contact";

export async function POST(request: Request) {
  try {
    await dbConnection();
    const { firstName, lastName, email, phone, message } = await request.json();

    if (!firstName || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Faltan campos obligatorios." },
        { status: 400 }
      );
    }

    const newMessage = await Contact.create({
      firstName,
      lastName,
      email,
      phone,
      message,
    });

    return NextResponse.json(
      { success: true, message: "Mensaje enviado correctamente", data: newMessage },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ Error en POST /api/contact:", error);
    return NextResponse.json(
      { success: false, message: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
