import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-[#0F1216] text-white py-12 border-t border-[#2A3038]">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-2xl font-serif font-bold mb-4 tracking-wider">
                    DE LA FUENTE
                </h2>
                <p className="text-zinc-500 text-sm">
                    © 2024 De La Fuente Jurídica Abogados. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}