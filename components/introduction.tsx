import Image from "next/image";
import { TypeAnimation } from 'react-type-animation';
import { FaDownload, FaProjectDiagram } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import Link from "next/link";

const Introduction = () => {
    return (
        <div className="z-20 w-full bg-darkBg/60">
            <div className="z-20 grid items-center h-full p-6 py-10 md:py-0 md:grid-cols-2 gap-8">
                <div className="flex justify-center md:justify-end relative">
                    {/* Fondo circular blur detrás de la imagen */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-[280px] md:h-[280px] rounded-full bg-gradient-to-r from-purple-500/30 to-blue-500/30 blur-2xl opacity-70 translate-x-6 md:translate-x-20"></div>
                    </div>
                    <Image
                        className="rounded-full transition-all duration-300 w-36 h-36 sm:w-48 sm:h-48 md:w-[220px] md:h-[220px] object-cover relative z-10"
                        src="/home-4.png"
                        priority
                        width={220}
                        height={220}
                        alt="Avatar"
                    />
                </div>
                <div className="flex flex-col justify-center max-w-md w-full">
                    <h1 className="mb-5 text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-10">
                        Cada idea es un comienzo, <br />
                        <TypeAnimation
                            sequence={[
                                'Conviertela en codigo',
                                1000,
                                'Conviertela en diseño',
                                1000,
                                'Conviertela en experiencia',
                                1000,
                                'Conviertela en realidad',
                                1000
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            className="font-bold text-secondary"
                        />
                    </h1>

                    <p className="mx-auto mb-2 text-lg md:text-xl md:mx-0 md:mb-8 text-center md:text-left">
                        Soy desarrollador frontend con más de 2 años de experiencia, especializado en <b>React y Tailwind CSS,</b> creando interfaces modernas que inspiran y conectan con las personas, <b>si lo piensas lo creamos</b>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:justify-start md:gap-10 w-full">
                        <Link
                            href="/portfolio"
                            className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-full sm:w-fit rounded-xl hover:shadow-xl hover:shadow-white/50 text-center flex items-center justify-center gap-2"
                        >
                            <FaProjectDiagram size={20}/>
                            <b>Proyectos</b>
                        </Link>
                        <Link
                            href="https://wa.me/573134800728"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-full sm:w-fit text-secondary border-secondary rounded-xl hover:shadow-xl hover:shadow-secondary text-center flex items-center justify-center gap-2"
                        >
                            <FaPhone size={18}/>
                            <b>Contactame</b>
                        </Link>
                        <Link
                            href="/projects"
                            className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-full sm:w-fit rounded-xl hover:shadow-xl hover:shadow-white/50 flex items-center justify-center gap-2"
                        >
                            <FaDownload size={18}/>
                            <b>HV</b>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Introduction;