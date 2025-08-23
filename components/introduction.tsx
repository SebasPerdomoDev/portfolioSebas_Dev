"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { FaDownload, FaProjectDiagram } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import Link from "next/link";

const Introduction = () => {
  const [open, setOpen] = useState(false);
  const hvRef = useRef<HTMLDivElement | null>(null);

  // Cerrar dropdown al hacer click fuera o con Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (hvRef.current && !hvRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div className="z-20 w-full bg-darkBg/60">
      <div className="z-20 grid items-center h-full p-6 py-10 md:py-0 md:grid-cols-2 gap-8">
        <div className="flex justify-center md:justify-end relative">
          <Image
                className="rounded-full transition-all duration-300 w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] object-cover relative z-10"
                src="/home-4.png"
                priority
                width={400}
                height={400}
                alt="Avatar"
                />

        </div>

        <div className="flex flex-col justify-center max-w-md w-full">
          <h1 className="mb-5 text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-10">
            Cada idea es un comienzo, <br />
            <TypeAnimation
              sequence={[
                "Conviertela en código",
                1000,
                "Conviertela en diseño",
                1000,
                "Conviertela en experiencia",
                1000,
                "Conviertela en realidad",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-bold text-secondary"
            />
          </h1>

          <p className="mx-auto mb-2 text-lg md:text-xl md:mx-0 md:mb-8 text-center md:text-left">
            Soy desarrollador frontend con más de 2 años de experiencia,
            especializado en <b>React y Tailwind CSS,</b> creando interfaces
            modernas que inspiran y conectan con las personas,{" "}
            <b>si lo piensas lo creamos</b>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:justify-start md:gap-10 w-full">
            <Link
              href="/portfolio"
              className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-full sm:w-fit rounded-xl hover:shadow-xl hover:shadow-white/50 text-center flex items-center justify-center gap-2"
            >
              <FaProjectDiagram size={20} />
              <b>Proyectos</b>
            </Link>

            <Link
              href="https://wa.me/573134800728"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-full sm:w-fit text-green-500 border-green-500 rounded-xl hover:shadow-xl hover:shadow-green-500 text-center flex items-center justify-center gap-2"
            >
              <FaPhone size={18} />
              <b>Contáctame</b>
            </Link>

           {/* HV con dropdown */}
<div className="relative w-full sm:w-auto z-[9999]" ref={hvRef}>
  <button
    type="button"
    onClick={() => setOpen(v => !v)}
    className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-full sm:w-fit text-secondary border-secondary rounded-xl hover:shadow-xl hover:shadow-secondary text-center flex items-center justify-center gap-2"
    aria-haspopup="menu"
    aria-expanded={open}
  >
    <FaDownload size={18} />
    <b>HV</b>
  </button>

  {open && (
    <div
      role="menu"
      className="absolute right-0 top-full mt-2 w-44 bg-black/80 border border-secondary rounded-xl text-white shadow-xl overflow-hidden pointer-events-auto z-[9999]"
    >
      <a
        href="/docs/hv-spanish.pdf"
        download
        role="menuitem"
        className="block px-4 py-2 text-sm hover:bg-secondary"
        onMouseDown={(e) => { e.stopPropagation(); setOpen(false); }}
        rel="noopener noreferrer"
      >
        Español (PDF)
      </a>

      <a
        href="/docs/HV-English.pdf"
        download
        role="menuitem"
        className="block px-4 py-2 text-sm hover:bg-secondary"
        onMouseDown={(e) => { e.stopPropagation(); setOpen(false); }}
        rel="noopener noreferrer"
      >
        English (PDF)
      </a>
    </div>
  )}
</div>
{/* Fin HV */}


          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;
