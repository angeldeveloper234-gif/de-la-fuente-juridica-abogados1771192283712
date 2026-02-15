import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 bg-[#0F1216] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
                    alt="Legal Office" 
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1216] via-[#0F1216]/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F1216] via-[#0F1216]/60 to-transparent" />
            </div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-8"
                    >
                        {/* HTML Headline from Blueprint */}
                        <h1 className="font-serif leading-tight">
                            <span className='block text-white/40 italic text-4xl md:text-5xl mb-4'>Protegiendo su</span> 
                            <span className='block text-white text-6xl md:text-8xl font-bold tracking-tighter'>LEGADO</span> 
                            <span className='block text-[#C6A87C] ml-20 text-6xl md:text-8xl font-bold tracking-tighter'>JURÍDICO</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-xl text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed border-l-2 border-[#C6A87C] pl-6"
                    >
                        Defensa penal y corporativa de alto nivel en Veracruz. Resultados tangibles, reputación impecable.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 items-start"
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] text-[#0F1216] hover:bg-[#b0956e] rounded-none px-8 h-14 text-lg font-semibold"
                            onClick={() => window.open("https://wa.me/522299010543?text=Solicito%20an%C3%A1lisis%20de%20caso%20jur%C3%ADdico", "_blank")}
                        >
                            Análisis de Caso (Gratuito)
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Floating Trust Card */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-32 right-8 md:right-20 bg-[#15191E]/90 backdrop-blur border border-[#C6A87C]/20 p-6 max-w-xs hidden md:block"
            >
                <div className="flex items-center gap-2 mb-2 text-[#C6A87C]">
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                </div>
                <p className="text-white font-serif text-lg">Est. 1998 | 5.0</p>
                <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">Excelencia Legal</p>
            </motion.div>
        </section>
    );
}