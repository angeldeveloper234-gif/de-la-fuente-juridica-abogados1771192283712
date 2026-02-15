import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
    {
        author: "Leidy Rubi Vazquez",
        quote: "Un abogado excepcional. La estrategia fue impecable.",
        rating: 5
    },
    {
        author: "Yliana De La Fuente",
        quote: "Profesionalismo y resultados garantizados.",
        rating: 5
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-[#15191E]">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-[#0F1216] p-10 border border-[#2A3038] relative"
                        >
                            <Quote className="absolute top-8 right-8 text-[#C6A87C]/20 w-12 h-12" />
                            <div className="flex gap-1 mb-6">
                                {[...Array(item.rating)].map((_, r) => (
                                    <span key={r} className="text-[#C6A87C]">★</span>
                                ))}
                            </div>
                            <p className="text-xl md:text-2xl font-serif text-white mb-8 leading-relaxed">
                                "{item.quote}"
                            </p>
                            <div>
                                <p className="text-[#C6A87C] font-bold uppercase tracking-widest text-sm">{item.author}</p>
                                <p className="text-zinc-500 text-xs">Cliente Verificado</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}