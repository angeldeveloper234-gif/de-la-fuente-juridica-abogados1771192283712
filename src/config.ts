export const config = {
    // Critical: Client UUID
    landingClientId: "abed20d1-e10d-4702-a978-df2bd6fdbf7a",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "https://calendly.com/", 
    paymentLink: "https://buy.stripe.com/", 
    googleMapsReviewUrl: "#", 

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            // Identity
            title: "Asistencia Legal IA",
            subtitle: "En línea",
            footerText: "De La Fuente Jurídica",
            
            // Branding / Colors (Tailwind classes)
            primaryColor: "bg-[#C6A87C] hover:bg-[#b0956e]", // Matte Gold
            gradient: "from-[#0F1216] to-[#1a1d21]", // Deep Obsidian
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "¿Busca asesoría legal inmediata en Veracruz? Estoy aquí para filtrar su caso.",
            reset: "Conversación reiniciada.",
            error: "Error de conexión. Intente nuevamente.",
            fallback: "No he entendido eso. ¿Podría reformularlo?",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+522299010543"
    },

    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};