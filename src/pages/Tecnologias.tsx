import { useState } from "react";

export default function Tecnologias() {
    const [tab, setTab] = useState<"skills" | "tools">("skills");

    const skills = [
        { name: "HTML5", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Angular", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg" }, // NUEVO
        { name: "TailwindCSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "NodeJS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "PHP", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
        { name: "Laravel", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
        { name: "CodeIgniter", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg" }, // NUEVO
        { name: "MySQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "Bootstrap", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
        { name: "Vite", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
        { name: "Docker", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" }, // NUEVO
    ];

    const tools = [
        { name: "VS Code", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
        { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
        { name: "GitHub", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
        { name: "NPM", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
        { name: "Insomnia", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/insomnia/insomnia-original.svg" },
        { name: "XAMPP", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xampp/xampp-original.svg" },
        { name: "Figma", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
        { name: "Photoshop", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" },
        { name: "Illustrator", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg" },
        { name: "Vercel", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
    ];

    const items = tab === "skills" ? skills : tools;

    return (
        <div className="pt-32 px-6 pb-20 max-w-7xl mx-auto text-center text-gray-200">

            <h1 className="text-4xl font-bold mb-10">
                Skills <span className="text-green-400">&</span> Tools
            </h1>

            {/* Tabs */}
            <div className="flex justify-center mb-10">
                <div className="bg-gray-800/50 border border-gray-700 rounded-full p-1 flex gap-2">
                    <button
                        onClick={() => setTab("skills")}
                        className={`px-6 py-2 rounded-full font-semibold transition ${tab === "skills"
                                ? "bg-green-400 text-black shadow-lg"
                                : "text-gray-300 hover:text-white"
                            }`}
                    >
                        SKILLS
                    </button>

                    <button
                        onClick={() => setTab("tools")}
                        className={`px-6 py-2 rounded-full font-semibold transition ${tab === "tools"
                                ? "bg-green-400 text-black shadow-lg"
                                : "text-gray-300 hover:text-white"
                            }`}
                    >
                        TOOLS
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {items.map((item, i) => (
                    <div
                        key={i}
                        className="bg-gray-900/40 border border-gray-800 rounded-xl p-6 flex flex-col items-center gap-4 hover:border-green-400/50 transition"
                    >
                        <img src={item.img} alt={item.name} className="w-14 h-14" />
                        <p className="text-gray-300">{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
