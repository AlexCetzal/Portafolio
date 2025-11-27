import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function Proyectos() {
    const projects = [
        {
            title: "One Billion Club",
            year: 2025,
            link: "https://onebillionclub.mx/",
            image: "/img/onebillion.png",
            tags: ["React", "Tailwind", "Framer Motion", "Landing Page"],
        },
        {
            title: "New Mérida — Registro",
            year: 2025,
            link: "https://newmerida.com/Registro/general",
            image: "/img/registro.png",
            tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        },
        // {
        //   title: "Gran San Diego Residencial (Mapa Lotes)",
        //   year: 2024,
        //   link: "https://github.com/AlexCetzal",
        //   image:
        //     "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=800",
        //   tags: ["Google Earth", "KMZ", "Diseño de lotes", "Map Overlay"],
        // },
        {
            title: "Portafolio Personal",
            year: 2024,
            link: "https://frolicking-banoffee-38ccad.netlify.app/",
            image: "/img/portafolio.png",
            tags: ["React", "Vite", "Tailwind", "Framer Motion"],
        },
        {
            title: "Sistema Administrativo Empresarial",
            year: 2024,
            link: "https://tudominio.com/sistema", // o el link real si lo tienes
            image: "/img/litransporte.png",       // pon la imagen que tú tengas
            tags: ["Angular", "CodeIgniter", "MySQL", "REST API", "Dashboard"],
        }
        // {
        //   title: "API REST CRUD",
        //   year: 2024,
        //   link: "https://github.com/AlexCetzal/api-rest",
        //   image:
        //     "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800",
        //   tags: ["NodeJS", "Express", "MongoDB"],
        // },
        // {
        //   title: "Sistema de Ventas",
        //   year: 2023,
        //   link: "https://github.com/AlexCetzal/sistema-ventas",
        //   image:
        //     "https://images.unsplash.com/photo-1556155092-8707de31f9c4?q=80&w=800",
        //   tags: ["PHP", "MySQL", "Bootstrap"],
        // },
    ];

    return (
        <div className="pt-32 px-6 pb-20 max-w-7xl mx-auto text-gray-200">

            {/* sección título */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10"
            >
                <span className="px-4 py-1 text-sm bg-green-400/10 text-green-400 border border-green-400/30 rounded-full">
                    • REAL PROJECTS
                </span>

                <h1 className="text-4xl font-bold mt-4">My Projects</h1>

                <p className="text-gray-400 mt-3 max-w-3xl">
                    These are real-world projects I have developed for clients and personal growth.
                    Each one reflects my dedication to quality, performance, and modern development.
                </p>
            </motion.div>

            {/* grid de proyectos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.a
                        key={index}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-green-400/40 transition backdrop-blur-sm"
                    >
                        {/* Imagen */}
                        <div className="h-48 overflow-hidden bg-black">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover hover:scale-105 transition duration-300"
                            />
                        </div>

                        {/* contenido */}
                        <div className="p-5">
                            <h2 className="text-xl font-semibold">{project.title}</h2>

                            {/* tags */}
                            <div className="flex flex-wrap gap-2 mt-3">
                                {project.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* año + botón */}
                            <div className="flex justify-between items-center mt-6">
                                <p className="text-gray-400 text-sm">{project.year}</p>

                                <div className="bg-gray-800 hover:bg-green-400 hover:text-black transition p-3 rounded-full">
                                    <FaArrowRight size={14} />
                                </div>
                            </div>
                        </div>
                    </motion.a>
                ))}
            </div>
        </div>
    );
}
