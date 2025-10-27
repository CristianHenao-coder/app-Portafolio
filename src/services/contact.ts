import axios from "axios";
import { ContactForm } from "@/interfaces/intercafe"; // Asegúrate del nombre correcto

const API_URL = "/api/contact";

export const sendMessage = async (data: ContactForm) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (error) {
    console.error("❌ Error al enviar mensaje:", error);
    return { success: false, message: "Error al enviar el mensaje" };
  }
};