import { useState } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaFacebook, FaWhatsapp, FaPaperPlane } from "react-icons/fa";

export default function Contacto() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        type: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("email", form.email);
        formData.append("type", form.type);
        formData.append("message", form.message);


        // Cambia "https://TU-DOMINIO.com/contacto.php" por la URL real
        const res = await fetch("https://TU-DOMINIO.com/contacto.php", {
            method: "POST",
            body: formData,
        });

        const data = await res.json();
        setLoading(false);

        alert(data.msg);
    };

    return (
        <div className="pt-32 px-6 pb-20 max-w-7xl mx-auto text-gray-200">

            <motion.h1
                className="text-center text-3xl md:text-4xl font-bold mb-12"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                Let’s Build <span className="text-green-400">Something Great</span>
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* LEFT SIDE */}
                <div className="space-y-8">

                    <div className="bg-gray-900/60 p-6 rounded-xl border border-gray-700">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-green-500/20 text-green-400">
                                <FaPhone size={22} />
                            </div>
                            <p className="font-medium">+52 999 326 9361</p>
                        </div>
                    </div>

                    <div className="bg-gray-900/60 p-6 rounded-xl border border-gray-700">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-green-500/20 text-green-400">
                                <FaEnvelope size={22} />
                            </div>
                            <p className="font-medium">albertocetzal0804@hotmail.com</p>
                        </div>
                    </div>

                    <div className="bg-gray-900/60 p-6 rounded-xl border border-gray-700">
                        <h3 className="text-xl font-semibold mb-4">Connect With Me</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <a
                                href="https://wa.me/529993269361"
                                target="_blank"
                                className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg transition"
                            >
                                <FaWhatsapp /> WhatsApp
                            </a>


                            {/* <button className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg transition">
                                <FaFacebook /> Facebook
                            </button> */}
                        </div>
                    </div>

                    <div className="bg-gray-900/60 p-6 rounded-xl border border-gray-700">
                        <h3 className="text-xl font-semibold mb-3">Quick Response Time</h3>
                        <p className="text-gray-400">
                            I typically respond within 24 hours. For urgent inquiries, WhatsApp is the fastest way to reach me.
                        </p>
                    </div>
                </div>

                {/* RIGHT SIDE - FORM */}
                <div className="bg-gray-900/60 p-8 rounded-xl border border-gray-700">

                    <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

                    <form className="space-y-6" onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="name"
                                onChange={handleChange}
                                placeholder="Full Name *"
                                className="w-full bg-gray-800 border border-gray-700 focus:border-green-400 outline-none px-4 py-3 rounded-lg"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                onChange={handleChange}
                                placeholder="Email Address *"
                                className="w-full bg-gray-800 border border-gray-700 focus:border-green-400 outline-none px-4 py-3 rounded-lg"
                                required
                            />
                        </div>

                        <select
                            name="type"
                            onChange={handleChange}
                            className="w-full bg-gray-800 border border-gray-700 focus:border-green-400 outline-none px-4 py-3 rounded-lg"
                        >
                            <option value="">Select enquiry type</option>
                            <option>Desarrollo web</option>
                            <option>Landing page</option>
                            <option>Proyecto inmobiliario</option>
                            <option>Consultoría</option>
                        </select>

                        <textarea
                            name="message"
                            onChange={handleChange}
                            rows={6}
                            placeholder="Message *"
                            className="w-full bg-gray-800 border border-gray-700 focus:border-green-400 outline-none px-4 py-3 rounded-lg"
                            required
                        ></textarea>

                        <button
                            type="submit"
                            className="w-full bg-green-400 hover:bg-green-300 text-black font-semibold py-3 rounded-lg flex justify-center items-center gap-3 transition"
                        >
                            <FaPaperPlane />
                            {loading ? "SENDING..." : "SEND MESSAGE"}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
}
