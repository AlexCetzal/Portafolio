import { motion } from "framer-motion";

export default function SobreMi() {
    return (
        <div className="pt-32 px-6 pb-20 max-w-7xl mx-auto text-gray-200 min-h-[70vh]">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* LEFT SIDE — TEXT */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    {/* Badge */}
                    <span className="inline-block px-4 py-1 text-sm bg-green-400/10 text-green-400 border border-green-400/30 rounded-full">
                        • AVAILABLE FOR WORK
                    </span>

                    <h1 className="text-4xl font-bold mt-6">Full-Stack Developer Jr</h1>

                    <p className="text-gray-400 mt-4 leading-relaxed">
                        Soy un desarrollador Full-Stack Junior con experiencia construyendo aplicaciones web,
                        sistemas administrativos y landing pages profesionales usando tecnologías modernas como
                        <span className="text-green-400"> React</span>,
                        <span className="text-green-400"> Node.js</span>,
                        <span className="text-green-400"> Tailwind CSS</span>,
                        <span className="text-green-400"> PHP</span> y
                        <span className="text-green-400"> Laravel</span>.
                        Me apasiona crear soluciones escalables, limpias y enfocadas al usuario.
                    </p>

                    {/* FEATURES */}
                    <div className="grid grid-cols-2 gap-4 mt-6 text-gray-300">

                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> React, Vue.js & TailwindCSS
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> NodeJS & Express
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> PHP & Laravel
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> MySQL & PostgreSQL
                            </li>
                        </ul>

                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> REST APIs
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> Git & GitHub
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> Landing Pages Pro
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-400">•</span> Deploy: Vite, Hostinger, CPanel
                            </li>
                        </ul>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex gap-4 mt-10">
                        <a
                            href="/contacto"
                            className="bg-green-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-green-300 transition"
                        >
                            LET'S TALK
                        </a>

                    </div>
                </motion.div>

                {/* RIGHT SIDE — IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    className="flex justify-center"
                >
                    <div className="bg-gray-900/40 p-6 rounded-2xl border border-gray-700 shadow-xl hover:border-green-400/40 transition">
                        <img
                            src="/img/dev.png"
                            alt="Developer"
                            className="w-full max-w-[240px] h-auto object-contain"
                        />
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
