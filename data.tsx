import { BookText, CodeSquare, HomeIcon, UserRound, Linkedin, Twitter, Rss, Twitch, Youtube, Crop, Pencil, Computer, Book, Rocket, Speech } from "lucide-react";
import { FaTiktok, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export const socialNetworks = [
    
    {
        id: 1,
        logo: <FaLinkedinIn size={30} strokeWidth={1} />,
        src: "https://www.linkedin.com/in/sebastian-perdomo-0165bb32a/",
    },
    {
        id: 2,
        logo: <FaTiktok  size={30} strokeWidth={1} />,
        src: "https://www.tiktok.com/@choco_dev?is_from_webapp=1&sender_device=pc",
    },
     {
        id: 3,
        logo: <FaWhatsapp  size={30} strokeWidth={1} />,
        src: "https://wa.me/573134800728",
    },
    
];


export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    {
        id: 3,
        title: "Book",
        icon: <BookText size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",
    },
    {
        id: 5,
        title: "Home",
        icon: <Speech size={25} color="#fff" strokeWidth={1} />,
        link: "/testimonials",
    },
];

export const dataAboutPage = [
    {
        id: 1,
        title: "Frontend Developer",
        subtitle: "Proyecto Talking English",
        description: "Desarrollo de software a la medida con interfaz interactiva y responsiva para la plataforma de Talking English con gestion de colegios, ususarios y digitalizando los libros fisicos, creando una experiencia de usuario fluida y atractiva, con minijuegos que mejoren el aprendizaje del idioma.",
        date: "Actualidad ",
    },
    {
        id: 2,
        title: "FullStack Developer",
        subtitle: "Proyecto Plataforma - Colegio Travesuras con Amor",
        description: "Desarrollo del LMS para el Colegio Travesuras con Amor, un software a la medida que incluyó la gestión de estudiantes y profesores, la creación de boletines personalizados y un sistema de eventos con recordatorios automáticos por correo. El proyecto fue diseñado de manera interactiva y totalmente adaptada a las necesidades del Colegio.",
        date: "May 2025",
    },
    {
        id: 3,
        title: "Pasantias Backend Developer",
        subtitle: "Neo Software Development",
        description: "Desarrolló el backend de un sistema de gestión de eventos con Golang, priorizando la eficiencia y escalabilidad, mediante la implementación de servicios API REST que aseguraron una comunicación confiable entre sistemas. Gestionó el control de versiones con Git y GitHub, optimizó procesos internos y la gestión de solicitudes HTTP para maximizar el rendimiento, y realizó ajustes en los entornos de desarrollo y producción, garantizando estabilidad y eficiencia en el despliegue del proyecto.",
        date: "Dic 2023",
    },
    {
        id: 4,
        title: "Tecnólogo en Desarrollo de Sistemas de Información y Redes",
        subtitle: "Fundacion Escuela Tecnologica de Neiva (FET)",
        description: "Diseño e implementación de sistemas de información mediante herramientas de programación, participación activa en proyectos de ingeniería de software. Diseño lógico y físico de redes WAN, diagnóstico y evaluación de la eficiencia de software, y en la selección de hardware para la automatización o actualización de procesos. Además, poseo experiencia en el diseño e implementación de páginas web.",
        date: "Dic 2023",
    },
    {
        id: 5,
        title: "Técnico Profesional en Soportes en Sistemas Informáticos",
        subtitle: "Fundacion Escuela Tecnologica de Neiva (FET)",
        description: "Técnico en sistemas, con formación en mantenimiento preventivo y correctivo de equipos de cómputo e impresoras, instalación y configuración de sistemas, soporte a aplicativos, redes de área local y bases de datos básicas, experiencia como asistente en desarrollo de software e instructor en el Sistema de Gestión de la Calidad, lo que me permite desempeñarme con solvencia en el ámbito tecnológico y proyectarme hacia un futuro tecnólogo en desarrollo de software.       ",
        date: "Dic 2022",
    },
]

export const dataCounter = [
    {
        id: 0,
        endCounter: 2,
        text: "Años de experiencia",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 1,
        endCounter: 12,
        text: "Clientes satisfechos",
        lineRight: true,
        lineRightMobile: false,
    },
    {
        id: 2,
        endCounter: 6,
        text: "Proyectos finalizados",
        lineRight: true,
        lineRightMobile: true,
    },
    
];

export const serviceData = [
    {
        icon: <Crop />,
        title: "Branding",
        description: "Desarrollo de una identidad de marca sólida y coherente, incluyendo diseño de logotipo, colores y elementos visuales",
    },
    {
        icon: <Pencil />,
        title: "Diseño web",
        description: "Diseño creativo y profesional de interfaces web intuitivas y atractivas, centradas en la experiencia del usuario",
    },
    {
        icon: <Computer />,
        title: "Desarrollo web",
        description: "Diseño y desarrollo de sitios web a medida, adaptados a tus necesidades",
    },
    
];

export const dataPortfolio = [
    {
        id: 1,
        title: "Web Pro",
        image: "/image-1.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 2,
        title: "Desarrollo Web Ágil",
        image: "/image-2.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 3,
        title: "Estrategias Web",
        image: "/image-3.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 4,
        title: "Ideas Creativas",
        image: "/image-4.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 5,
        title: "Webs Impactantes",
        image: "/image-5.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 6,
        title: "Web Dinámica",
        image: "/image-6.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 7,
        title: "Dark Web ",
        image: "/image-7.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 8,
        title: "E-commerce web",
        image: "/image-8.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    }
];

export const dataTestimonials = [
    {
        id: 1,
        name: "George Snow",
        description:
            "¡Increíble plataforma! Los testimonios aquí son genuinos y me han ayudado a tomar decisiones informadas. ¡Altamente recomendado!",
        imageUrl: "/profile1.png",
    },
    {
        id: 2,
        name: "Juan Pérez",
        description:
            "Me encanta la variedad de testimonios disponibles en esta página. Es inspirador ver cómo otras personas han superado desafíos similares a los míos. ¡Gracias por esta invaluable fuente de motivación!",
        imageUrl: "/profile2.png",
    },
    {
        id: 3,
        name: "María García",
        description:
            "Excelente recurso para obtener opiniones auténticas sobre diferentes productos y servicios. Me ha ayudado mucho en mis compras en línea. ¡Bravo por este sitio!",
        imageUrl: "/profile3.png",
    },
    {
        id: 4,
        name: "Laura Snow",
        description:
            "¡Qué descubrimiento tan fantástico! Los testimonios aquí son honestos y detallados. Me siento más seguro al tomar decisiones después de leer las experiencias compartidas por otros usuarios.",
        imageUrl: "/profile4.png",
    },
    {
        id: 5,
        name: "Carlos Sánchez",
        description:
            "Una joya en la web. Los testimonios son fáciles de encontrar y están bien organizados. ¡Definitivamente mi destino número uno cuando necesito referencias confiables!",
        imageUrl: "/profile5.png",
    },
    {
        id: 6,
        name: "Antonio Martínez",
        description:
            "¡Fantástico recurso para aquellos que buscan validación antes de tomar decisiones importantes! Los testimonios aquí son veraces y realmente útiles. ¡Gracias por simplificar mi proceso de toma de decisiones!",
        imageUrl: "/profile6.png",
    },
];