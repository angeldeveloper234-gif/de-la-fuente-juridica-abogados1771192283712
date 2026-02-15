import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const areas = [
    "Defensa Penal",
    "Derecho Corporativo",
    "Amparos",
    "Derecho Civil & Familiar"
];

export function PracticeAreas() {
    return (
        <section id="areas" className="py-24 bg-[#0F1216] border-t border-[#2A3038]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Áreas de Práctica</h2>
                        <p className="text-zinc-400">Especialización absoluta en litigio complejo.</p>
                    </div>
                </div>

                <div className="flex flex-col">
                    {areas.map((area, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group border-b border-[#2A3038] hover:border-[#C6A87C] transition-colors py-8 flex items-center justify-between cursor-pointer"
                        >
                            <span className="text-2xl md:text-4xl font-serif text-zinc-300 group-hover:text-white transition-colors">
                                {area}
                            </span>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-20px] group-hover:translate-x-0 duration-300">
                                <ArrowRight className="text-[#C6A87C] w-8 h-8" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}