import axios from "axios";

const API_URL = "/api/projects"; // Ruta interna de Next.js

export const getProjects = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("❌ Error al obtener proyectos:", error);
    throw error;
  }
};


export const getProjectById = async (id: string) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error al obtener proyecto:", error);
    throw error;
  }
};
