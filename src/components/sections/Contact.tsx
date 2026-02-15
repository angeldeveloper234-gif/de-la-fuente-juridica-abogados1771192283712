import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-[#0F1216] text-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">Consulte con un Especialista</h2>
                        <p className="text-zinc-400 mb-12 text-lg">
                            Su caso requiere atención inmediata y experta. No deje su libertad o patrimonio al azar.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-[#C6A87C] w-6 h-6 mt-1" />
                                <div>
                                    <h4 className="font-bold text-white mb-1">Oficina Principal</h4>
                                    <p className="text-zinc-400">C. J. B. Lobos 698-poligono 1, Centro, 91700 Veracruz, Ver.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="text-[#C6A87C] w-6 h-6 mt-1" />
                                <div>
                                    <h4 className="font-bold text-white mb-1">Teléfonos</h4>
                                    <p className="text-zinc-400">+52 229 901 0543</p>
                                    <p className="text-zinc-400">+52 229 178 5709</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <Button 
                                size="lg" 
                                className="bg-[#25D366] hover:bg-[#20bd5a] text-white border-none w-full md:w-auto"
                                onClick={() => window.open("https://wa.me/522299010543", "_blank")}
                            >
                                <MessageCircle className="mr-2 w-5 h-5" />
                                Iniciar Conversación WhatsApp
                            </Button>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="h-[400px] w-full bg-[#15191E] rounded-lg overflow-hidden border border-[#2A3038]"
                    >
                        {/* Map with Grayscale/Invert Filter */}
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.456789012345!2d-96.1409!3d19.1789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDEwJzQ0LjAiTiA5NsKwMDgnMjcuMiJX!5e0!3m2!1sen!2smx!4v1600000000000!5m2!1sen!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(125%) brightness(75%)" }} 
                            allowFullScreen 
                            loading="lazy"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}