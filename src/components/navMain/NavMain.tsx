"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavMain() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Inicio", path: "/" },
    { name: "Portafolio", path: "/portafolio" },
    { name: "Contacto", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-md z-50 flex items-center justify-between px-8 py-4">
  
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/images/icono-ch.png" 
          alt="Logo Cris-Coder"
          width={40}
          height={40}
          className="rounded-full object-contain"
        />
        <span className="text-white font-bold text-lg tracking-wider">
          CRIS-CODER
        </span>
      </Link>

      <ul className="flex gap-10 text-white font-medium text-sm md:text-base">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              href={link.path}
              className={`transition-colors duration-200 ${
                pathname === link.path
                  ? "text-green-400 border-b-2 border-green-400 pb-1"
                  : "hover:text-green-400"
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
