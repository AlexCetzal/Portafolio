import { motion } from "framer-motion";
import { FaDownload, FaEnvelope } from "react-icons/fa";

export default function Home() {
    return (
        <div className="pt-32 px-6 pb-20 max-w-7xl mx-auto text-gray-200">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                {/* LEFT — TEXT */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Small Accent Line */}
                    <div className="w-32 h-1 bg-green-400 mb-6 rounded-full"></div>

                    {/* Main Title */}
                    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                        Hi, I am <br />
                        <span className="text-green-400 text-6xl md:text-7xl block mt-2">
                            Alberto,
                        </span>
                        Full-Stack Developer Jr
                    </h1> 

                    {/* Intro Text (AQUÍ VA TU TEXTO NUEVO) */}
                    <p className="mt-5 text-gray-400 max-w-xl leading-relaxed">
                        Desarrollador de Software Full Stack Junior con dos años de experiencia en el desarrollo de
                        aplicaciones web y móviles. Enfocado en crear experiencias digitales funcionales y centradas
                        en el usuario, priorizando la usabilidad, el rendimiento y la escalabilidad. Con conocimientos
                        en diseño de interfaces intuitivas y desarrollo backend, implemento soluciones eficientes utilizando
                        tecnologías modernas. Comprometido con la calidad del software y alineado con los objetivos del negocio.
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-8">

                        {/* Resume Button */}
                        <a
                            href="/CV-ALBERTO-ALEJANDRO-CETZAL-CHAN.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-green-400 hover:bg-green-300 text-black font-semibold px-6 py-3 rounded-lg shadow-sm transition"
                        >
                            <FaDownload /> Download CV
                        </a>

                        {/* Contact Button */}
                        <a
                            href="/contacto"
                            className="flex items-center gap-2 border border-green-400 text-green-400 hover:bg-green-400 hover:text-black font-semibold transition px-6 py-3 rounded-lg shadow-sm"
                        >
                            <FaEnvelope /> Contact Me
                        </a>

                    </div>


                 
                </motion.div>

                {/* RIGHT — IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center"
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-green-400/10 blur-3xl rounded-full scale-150"></div>

                        <img
                            src="/img/perfil.png"
                            alt="Alberto Cetzal"
                            className="relative w-[300px] md:w-[380px] rounded-full shadow-2xl object-cover"
                        />
                    </div>
                </motion.div>

            </div>
        </div>
    );
}   
