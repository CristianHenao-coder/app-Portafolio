"use client";

import { useState } from "react";
import { sendMessage } from "@/services/contact";
import { ContactForm } from "@/interfaces/intercafe";
import { Notificaction } from "@/helpers/utils";


export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: undefined,
    message: "",
  });

  const [loading, setLoading] = useState(false);



const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  const { name, value } = e.target;

  setForm((prev) => ({
    ...prev,
    [name]:
      name === "phone"
        ? value === "" 
          ? null
          : isNaN(Number(value))
          ? prev.phone 
          : Number(value)
        : value,
  }));
};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await sendMessage(form);

      if (res.success) {
        Notificaction("Mensaje enviado correctamente", "success");
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          phone:  null,
          message: "",
        });
      } else {
        Notificaction(" No se pudo enviar el mensaje", "error");
      }
    } catch {
      Notificaction(" Error al conectar con el servidor", "error");
    } finally {
      setLoading(false);
    }
  };
  return (

    
    <section
        className="relative flex flex-col items-center justify-center w-full min-h-screen bg-cover bg-center bg-no-repeat px-6 py-12"
        style={{ backgroundImage: "url('/images/home/fondo_manos.png')" }}
        >
            
            <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-xl border border-green-400/30 rounded-2xl p-8 max-w-lg w-full shadow-lg"
      >
        <h2 className="text-3xl font-bold text-green-700 text-center mb-6">Contáctame</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="Nombre"
            value={form.firstName}
            onChange={handleChange}
            required
            className="p-3 rounded-md bg-white/20 border border-green-400/30 text-green-900 placeholder:text-green-600"
          />
          <input
            type="text"
            name="lastName"
            placeholder="Apellido"
            value={form.lastName}
            onChange={handleChange}
            className="p-3 rounded-md bg-white/20 border border-green-400/30 text-green-900 placeholder:text-green-600"
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={handleChange}
          required
          className="p-3 w-full mt-4 rounded-md bg-white/20 border border-green-400/30 text-green-900 placeholder:text-green-600"
        />

        <input
          type="text"
          name="phone"
          placeholder="Teléfono (opcional)"
            value={form.phone ?? ""} 
          onChange={handleChange}
          className="p-3 w-full mt-4 rounded-md bg-white/20 border border-green-400/30 text-green-900 placeholder:text-green-600"
        />

        <textarea
          name="message"
          placeholder="Tu mensaje..."
          value={form.message}
          onChange={handleChange}
          required
          className="p-3 w-full mt-4 h-32 rounded-md bg-white/20 border border-green-400/30 text-green-900 placeholder:text-green-600"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition duration-300 font-semibold"
        >
          {loading ? "Enviando..." : "Enviar"}
        </button>
      </form>
   
    </section>
  );
}
