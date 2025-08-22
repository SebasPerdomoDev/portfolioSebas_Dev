import AvatarServices from "@/components/avatar-services";
import CircleImage from "@/components/circle-image";
import SliderServices from "@/components/slider-services";
import TransitionPage from "@/components/transition-page";

const ServicesPage = () => {
    return (
        <>

            <TransitionPage />
            <CircleImage />
            <AvatarServices />
            <div className="grid items-center justify-center h-screen max-w-5xl gap-6 mx-auto md:grid-cols-2">
                <div className="max-w-[450px]">

                    <h1 className="text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-5">Mis <span className="font-bold text-secondary"> servicios.</span></h1>
                    <p className="mb-3 text-xl text-gray-300">
                        Desarrollo web frontend, enfocándose en construir experiencias digitales modernas que combinan diseño atractivo con alto rendimiento. Domina tecnologías como JavaScript, React, Bootstrap y Tailwind CSS, con las que crea interfaces dinámicas, responsivas y alineadas con la identidad de cada marca, ayudando a fortalecer su presencia en línea y generar mayor impacto en los usuarios.
                    </p>
                    <a
                      href="https://wa.me/573134800728"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/65 inline-block"
                    >
                      Contactame
                    </a>
                </div>

                {/* SLIDER */}
                <div>
                    <SliderServices />
                </div>
            </div>
        </>
    );
}

export default ServicesPage;