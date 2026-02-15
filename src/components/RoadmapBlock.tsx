import { motion } from "framer-motion";

const steps = [
    {
        step: "01",
        title: "Diagnóstico IA",
        desc: "Pre-análisis inmediato de viabilidad y riesgos del caso."
    },
    {
        step: "02",
        title: "Diseño de Defensa",
        desc: "Estrategia a medida para protección patrimonial o libertad."
    },
    {
        step: "03",
        title: "Resolución",
        desc: "Ejecución implacable en tribunales y negociación."
    }
];

export function RoadmapBlock() {
    return (
        <section id="roadmap" className="py-24 bg-[#0F1216] text-white">
            <div className="container mx-auto px-4">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">La Estrategia de Defensa</h2>
                    <div className="h-1 w-20 bg-[#C6A87C]" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative p-8 border border-[#2A3038] bg-[#15191E] hover:border-[#C6A87C]/50 transition-colors group"
                        >
                            <div className="text-6xl font-serif font-bold text-[#2A3038] group-hover:text-[#C6A87C]/20 transition-colors mb-6">
                                {item.step}
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-white">{item.title}</h3>
                            <p className="text-zinc-400 leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}