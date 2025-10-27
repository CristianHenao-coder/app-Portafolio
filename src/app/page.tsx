"use client";



import Image from "next/image";
import NavMain from "@/components/navMain/NavMain";
import { Anton } from "next/font/google";


const anton = Anton({ subsets: ["latin"], weight: "400" });



export default function Home() {
  return (
   
   <>
    <NavMain />
  
    <main className="flex flex-col w-full bg-[#e4efe2] text-green-900">

  <section
  className="relative min-h-screen w-screen flex flex-col justify-center items-center overflow-hidden
             bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('/images/home/portada_Home.png')" }}
>
  {/*  Capa de oscurecimiento */}
  <div className="absolute inset-0 bg-black/30"></div>

  {/* Contenedor de texto (independiente del resto) */}
  <div className="absolute top-[12%] flex flex-col items-center z-30">
    <h1 className="text-white font-semibold text-center text-sm md:text-lg tracking-wide mb-2">
      Desarrollo web moderno con React, Next.js y TailwindCSS
    </h1>

    <h2
      className={`${anton.className} text-[20vw] md:text-[18vw] text-[#e6e6e6]
                  uppercase tracking-[-0.03em] leading-none drop-shadow-[4px_4px_10px_rgba(0,0,0,0.6)]`}
    >
      PORTAFOLIO
    </h2>
  </div>


  <div className="absolute bottom-0 flex justify-center w-full z-50">

    <Image
      src="/images/persona-meditando.png"
      alt="Persona meditando"
      width={700}
      height={700}
      className="object-contain drop-shadow-2xl"
    />
  </div>

  {/* Íconos flotando en forma de ola */}
  <div className="absolute w-[999px] h-[400px] flex justify-center items-center z-40 bottom-[18%]">

    
    <div className="absolute left-[2%] flex items-center gap-6">
      <div className="translate-y-[15px]">
        <Image src="/images/react-icon.png" alt="React" width={77} height={77} />
      </div>
      <div className="-translate-y-[10px]">
        <Image src="/images/python-icon.png" alt="Python" width={77} height={77} />
      </div>
      <div className="translate-y-[25px]">
        <Image src="/images/angular-icon.png" alt="Angular" width={77} height={77} />
      </div>
    </div>


    <div className="absolute right-[2%] flex items-center gap-6">
      <div className="translate-y-[25px]">
        <Image src="/images/html-icon.png" alt="HTML" width={77} height={77} />
      </div>
      <div className="-translate-y-[10px]">
        <Image src="/images/js-icon.png" alt="JavaScript" width={77} height={77} />
      </div>
      <div className="translate-y-[15px]">
        <Image src="/images/css-icon.png" alt="CSS" width={77} height={77} />
      </div>
    </div>
  </div>
</section>


  
      <section className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-10 px-10  bg-[url('/images/home/fondo_manos.png')] bg-cover bg-center text-white">
        <div className="w-full md:w-1/2 flex justify-center">
          <Image
            src="/images/cristian-formal.png"
            alt="Cristian Henao"
            width={800}
            height={800}
            className="rounded-2xl shadow-lg"
          />
        </div>
        <div className="w-full md:w-1/2 text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            CRISTIAN HENAO
          </h2>
          <p className="text-lg leading-relaxed mb-6">
            Soy Cris, una persona curiosa y apasionada por aprender y crear.
              Me gusta entender cómo funcionan las cosas y encontrar formas de mejorarlas.
              Trabajo en desarrollo web, con conocimientos en JavaScript, HTML, CSS, React, Next.js, MongoDB y Axios.
              Sé crear APIs, aplicar métodos CRUD y trabajar en equipo con GitHub, Jira y Azure.
              Disfruto los retos, liderar proyectos y aportar ideas que sumen valor real.
          </p>

          <div className="flex gap-5 mt-5">
            <a href="#" className="hover:scale-110 transition-transform">
              <Image src="/images/instagram.png" alt="Instagram" width={60} height={60} />
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <Image src="/images/github.png" alt="GitHub" width={60} height={60} />
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <Image src="/images/linkedin.png" alt="LinkedIn" width={60} height={60} />
            </a>
          </div>
        </div>
      </section>

      <section className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-10 px-10 bg-[#f6f6f6]  text-green-900">
        <div className="w-full md:w-1/2 text-left">
          <h3 className="text-3xl font-semibold mb-2">
            Marketing Digital con IA (2022)
          </h3>
          <p className="text-lg leading-relaxed mb-6">
              También ayudo a empresas de distintos sectores —como odontología, restaurantes, spa a crecer con estrategias digitales.
              Creo embudos de venta, gestiono campañas publicitarias y aplico copywriting persuasivo para atraer y conectar con el público correcto.
              Además, desarrollo chatbots con inteligencia artificial que automatizan la atención al cliente y mejoran la eficiencia del negocio,
             combino la tecnología y el marketing para crear soluciones que generen resultados reales.  
                  
          </p>
          <div className="flex gap-5">
            <a href="#" className="hover:scale-110 transition-transform">
              <p>Marketing Artificial</p>
              <Image src="/images/instagram.png" alt="Instagram" width={80} height={80} />
            </a>
            
            <a href="#" className="hover:scale-110 transition-transform">
              <p>Inmobiliaria </p>
              <Image src="/images/instagram.png" alt="Instagram" width={80} height={80} />
            </a>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <Image
            src="/images/cristian-leadership.png"
            alt="Liderazgo"
            width={800}
            height={800}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>
    </main>
  </>
  );
}
